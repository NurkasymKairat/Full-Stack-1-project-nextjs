require('dotenv').config()
const http = require('http');
const path = require('path');
const url = require('url');

const {
  readJsonFile,
  writeJsonFile,
  sendJson,
  parseBody,
  generateId,
  hashPassword,
  comparePassword,
  createToken,
  verifyToken,
  calculateAverageRating,
  matchDynamicRoute,
  getIdFromPath
} = require('./details');

const PORT = process.env.PORT || 5000

const usersFile = path.join(__dirname, 'database', 'users.json');
const productsFile = path.join(__dirname, 'database', 'products.json');
const purchasesFile = path.join(__dirname, 'database', 'purchases.json');

const server = http.createServer(async (req, res) => {
  const parsedUrl = url.parse(req.url, true);
  const pathname = parsedUrl.pathname;
  const method = req.method;

  if (method === 'OPTIONS') {
    res.writeHead(204, {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end();
    return;
  }

  try {
    if (method === 'POST' && pathname === '/register') {
      const body = await parseBody(req);
      const { username, email, password } = body;

      if (!username || !email || !password) {
        return sendJson(res, 400, {
          message: 'username, email, and password are required'
        });
      }

      const users = readJsonFile(usersFile);

      const existingUser = users.find(
        (user) => user.email.toLowerCase() === email.toLowerCase()
      );

      if (existingUser) {
        return sendJson(res, 409, { message: 'User with this email already exists' });
      }

      const passwordHash = await hashPassword(password);

      const newUser = {
        id: generateId('user'),
        username: username.trim(),
        email: email.trim().toLowerCase(),
        passwordHash,
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      writeJsonFile(usersFile, users);

      return sendJson(res, 201, {
        message: 'User registered successfully',
        user: {
          id: newUser.id,
          username: newUser.username,
          email: newUser.email
        }
      });
    }


    if (method === 'POST' && pathname === '/login') {
      const body = await parseBody(req);
      const { email, password } = body;

      if (!email || !password) {
        return sendJson(res, 400, {
          message: 'email and password are required'
        });
      }

      const users = readJsonFile(usersFile);
      const user = users.find(
        (u) => u.email.toLowerCase() === email.toLowerCase()
      );

      if (!user) {
        return sendJson(res, 401, { message: 'Invalid email or password' });
      }

      const isPasswordCorrect = await comparePassword(password, user.passwordHash);

      if (!isPasswordCorrect) {
        return sendJson(res, 401, { message: 'Invalid email or password' });
      }

      const token = createToken(user);

      return sendJson(res, 200, {
        message: 'Login successful',
        token,
        user: {
          id: user.id,
          username: user.username,
          email: user.email
        }
      });
    }


    if (method === 'GET' && pathname === '/me') {
      try {
        const decoded = verifyToken(req);
        const users = readJsonFile(usersFile);

        const user = users.find((u) => u.id === decoded.userId);

        if (!user) {
          return sendJson(res, 404, { message: 'User not found' });
        }

        return sendJson(res, 200, {
          user: {
            id: user.id,
            username: user.username,
            email: user.email
          }
        });
      } catch (error) {
        return sendJson(res, 401, { message: 'Unauthorized' });
      }
    }


    if (method === 'GET' && pathname === '/products') {
      const { sellerName, category } = parsedUrl.query;
      let products = readJsonFile(productsFile);

      if (sellerName) {
        products = products.filter((item) =>
          item.sellerName &&
          item.sellerName.toLowerCase() === sellerName.toLowerCase()
        );
      }

      if (category) {
        products = products.filter((item) =>
          item.category &&
          item.category.toLowerCase() === category.toLowerCase()
        );
      }

      return sendJson(res, 200, products);
    }


    if (method === 'GET' && matchDynamicRoute(pathname, '/products')) {
      const parts = pathname.split('/').filter(Boolean);

      if (parts.length === 2) {
        const productId = parts[1];
        const products = readJsonFile(productsFile);

        const product = products.find((p) => String(p.id) === String(productId));

        if (!product) {
          return sendJson(res, 404, { message: 'Product not found' });
        }

        return sendJson(res, 200, product);
      }
    }


    if (method === 'POST' && pathname === '/products') {
      let decoded;

      try {
        decoded = verifyToken(req);
      } catch (error) {
        return sendJson(res, 401, { message: 'Unauthorized' });
      }

      const body = await parseBody(req);
      const { name, description, price, image, img, quantity, option, corpus, size, color, battery, tips, category } = body;

      if (!name || price == null) {
        return sendJson(res, 400, {
          message: 'name and price are required'
        });
      }

      if (Number(price) <= 0) {
        return sendJson(res, 400, { message: 'Price must be greater than 0' });
      }

      const products = readJsonFile(productsFile);

      const maxId = products.reduce((max, p) => {
        const numId = typeof p.id === 'number' ? p.id : 0;
        return numId > max ? numId : max;
      }, 0);

      const newProduct = {
        id: maxId + 1,
        name: name.trim(),
        description: description ? description.trim() : '',
        price: String(price),
        image: image || img || '',
        img: img || image || '',
        quantity: quantity != null ? Number(quantity) : 10,
        option: option || [],
        corpus: corpus || '',
        size: size || '',
        color: color || '',
        battery: battery || '',
        tips: tips || '',
        category: category || '',
        sellerId: decoded.userId,
        sellerName: decoded.username,
        comments: [],
        averageRating: 0,
        createdAt: new Date().toISOString()
      };

      products.push(newProduct);
      writeJsonFile(productsFile, products);

      return sendJson(res, 201, {
        message: 'Product created successfully',
        product: newProduct
      });
    }


    if (method === 'PUT' && matchDynamicRoute(pathname, '/products')) {
      const parts = pathname.split('/').filter(Boolean);
      if (parts.length === 2) {
        let decoded;

        try {
          decoded = verifyToken(req);
        } catch (error) {
          return sendJson(res, 401, { message: 'Unauthorized' });
        }

        const productId = parts[1];
        const body = await parseBody(req);

        const products = readJsonFile(productsFile);
        const productIndex = products.findIndex((p) => String(p.id) === String(productId));

        if (productIndex === -1) {
          return sendJson(res, 404, { message: 'Product not found' });
        }

        const product = products[productIndex];

        // if (product.sellerId !== decoded.userId) {
        //   return sendJson(res, 403, { message: 'You can update only your own product' });
        // }

        const updatedProduct = {
          ...product,
          name: body.name ? body.name.trim() : product.name,
          description: body.description != null ? body.description.trim() : (product.description || ''),
          price: body.price != null ? String(body.price) : product.price,
          image: body.image || body.img || product.image || '',
          img: body.img || body.image || product.img || '',
          quantity: body.quantity != null ? Number(body.quantity) : product.quantity,
          category: body.category || product.category || '',
          color: body.color || product.color || '',
          option: body.option || product.option || [],
          corpus: body.corpus || product.corpus || '',
          size: body.size || product.size || '',
          battery: body.battery || product.battery || '',
          tips: body.tips || product.tips || '',
        };

        if (!updatedProduct.name) {
          return sendJson(res, 400, { message: 'Invalid product data' });
        }

        if (Number(updatedProduct.price) <= 0) {
          return sendJson(res, 400, { message: 'Price must be greater than 0' });
        }

        if (updatedProduct.quantity < 0) {
          return sendJson(res, 400, { message: 'Quantity cannot be negative' });
        }

        products[productIndex] = updatedProduct;
        writeJsonFile(productsFile, products);

        return sendJson(res, 200, {
          message: 'Product updated successfully',
          product: updatedProduct
        });
      }
    }

    if (method === 'DELETE' && matchDynamicRoute(pathname, '/products')) {
      const parts = pathname.split('/').filter(Boolean);

      if (parts.length === 2) {
        let decoded;

        try {
          decoded = verifyToken(req);
        } catch (error) {
          return sendJson(res, 401, { message: 'Unauthorized' });
        }

        const productId = parts[1];
        const products = readJsonFile(productsFile);

        const product = products.find((p) => String(p.id) === String(productId));

        if (!product) {
          return sendJson(res, 404, { message: 'Product not found' });
        }

        // if (product.sellerId !== decoded.userId) {
        //   return sendJson(res, 403, { message: 'You can delete only your own product' });
        // }

        const filteredProducts = products.filter((p) => String(p.id) !== String(productId));
        writeJsonFile(productsFile, filteredProducts);

        return sendJson(res, 200, {
          message: 'Product deleted successfully'
        });
      }
    }

    if (method === 'POST' && pathname.includes('/comments')) {
      const parts = pathname.split('/').filter(Boolean);

      if (parts.length === 3 && parts[0] === 'products' && parts[2] === 'comments') {
        let decoded;

        try {
          decoded = verifyToken(req);
        } catch (error) {
          return sendJson(res, 401, { message: 'Unauthorized' });
        }

        const productId = parts[1];
        const body = await parseBody(req);
        const { comment, rating } = body;

        if (!comment || rating == null) {
          return sendJson(res, 400, {
            message: 'comment and rating are required'
          });
        }

        const numericRating = Number(rating);

        if (numericRating < 1 || numericRating > 5) {
          return sendJson(res, 400, {
            message: 'Rating must be between 1 and 5'
          });
        }

        const products = readJsonFile(productsFile);
        const productIndex = products.findIndex((p) => String(p.id) === String(productId));

        if (productIndex === -1) {
          return sendJson(res, 404, { message: 'Product not found' });
        }

        const newComment = {
          id: generateId('comment'),
          userId: decoded.userId,
          username: decoded.username,
          comment: comment.trim(),
          rating: numericRating,
          createdAt: new Date().toISOString()
        };

        products[productIndex].comments.push(newComment);
        products[productIndex].averageRating = calculateAverageRating(
          products[productIndex].comments
        );

        writeJsonFile(productsFile, products);

        return sendJson(res, 201, {
          message: 'Comment added successfully',
          product: products[productIndex]
        });
      }
    }

    if (method === 'POST' && pathname.includes('/buy')) {
      const parts = pathname.split('/').filter(Boolean);

      if (parts.length === 3 && parts[0] === 'products' && parts[2] === 'buy') {
        let decoded;

        try {
          decoded = verifyToken(req);
        } catch (error) {
          return sendJson(res, 401, { message: 'Unauthorized' });
        }

        const productId = parts[1];

        const products = readJsonFile(productsFile);
        const purchases = readJsonFile(purchasesFile);

        const productIndex = products.findIndex((p) => String(p.id) === String(productId));

        if (productIndex === -1) {
          return sendJson(res, 404, { message: 'Product not found' });
        }

        const product = products[productIndex];

        if (product.quantity <= 0) {
          return sendJson(res, 400, {
            message: 'Product is out of stock'
          });
        }

        products[productIndex].quantity -= 1;

        const newPurchase = {
          id: generateId('purchase'),
          userId: decoded.userId,
          productId: product.id,
          productName: product.name,
          price: product.price,
          purchaseDate: new Date().toISOString()
        };

        purchases.push(newPurchase);

        writeJsonFile(productsFile, products);
        writeJsonFile(purchasesFile, purchases);

        return sendJson(res, 201, {
          message: 'Product purchased successfully',
          purchase: newPurchase
        });
      }
    }
    if (method === 'GET' && pathname === '/purchases') {
      let decoded;

      try {
        decoded = verifyToken(req);
      } catch (error) {
        return sendJson(res, 401, { message: 'Unauthorized' });
      }

      const purchases = readJsonFile(purchasesFile);
      const myPurchases = purchases.filter(
        (purchase) => purchase.userId === decoded.userId
      );

      return sendJson(res, 200, myPurchases);
    }

    return sendJson(res, 404, { message: 'Route not found' });
  } catch (error) {
    console.error('Server error:', error);
    return sendJson(res, 500, {
      message: 'Internal server error',
      error: error.message
    });
  }
});

server.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});