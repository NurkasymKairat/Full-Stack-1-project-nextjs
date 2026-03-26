require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');

const {
  readJsonFile,
  writeJsonFile,
  generateId,
  hashPassword,
  comparePassword,
  createToken,
  auth,
  calculateAverageRating,
} = require('./details');

const app = express();
const PORT = process.env.PORT || 5001;

app.use(cors());
app.use(express.json());

const usersFile = path.join(__dirname, 'database', 'users.json');
const productsFile = path.join(__dirname, 'database', 'products.json');
const purchasesFile = path.join(__dirname, 'database', 'purchases.json');


app.post('/register', async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: 'username, email, and password are required' });
  }

  const users = readJsonFile(usersFile);

  if (users.find((u) => u.email.toLowerCase() === email.toLowerCase())) {
    return res.status(409).json({ message: 'User with this email already exists' });
  }

  const passwordHash = await hashPassword(password);

  const newUser = {
    id: generateId('user'),
    username: username.trim(),
    email: email.trim().toLowerCase(),
    passwordHash,
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  writeJsonFile(usersFile, users);

  res.status(201).json({
    message: 'User registered successfully',
    user: { id: newUser.id, username: newUser.username, email: newUser.email },
  });
});

app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ message: 'email and password are required' });
  }

  const users = readJsonFile(usersFile);
  const user = users.find((u) => u.email.toLowerCase() === email.toLowerCase());

  if (!user || !(await comparePassword(password, user.passwordHash))) {
    return res.status(401).json({ message: 'Invalid email or password' });
  }

  const token = createToken(user);

  res.json({
    message: 'Login successful',
    token,
    user: { id: user.id, username: user.username, email: user.email },
  });
});

app.get('/me', auth, (req, res) => {
  const users = readJsonFile(usersFile);
  const user = users.find((u) => u.id === req.user.userId);

  if (!user) return res.status(404).json({ message: 'User not found' });

  res.json({ user: { id: user.id, username: user.username, email: user.email } });
});



app.get('/products', (req, res) => {
  const { sellerName, category } = req.query;
  let products = readJsonFile(productsFile);

  if (sellerName) {
    products = products.filter(
      (p) => p.sellerName && p.sellerName.toLowerCase() === sellerName.toLowerCase()
    );
  }

  if (category) {
    products = products.filter(
      (p) => p.category && p.category.toLowerCase() === category.toLowerCase()
    );
  }

  res.json(products);
});

app.get('/products/:id', (req, res) => {
  const products = readJsonFile(productsFile);
  const product = products.find((p) => String(p.id) === req.params.id);

  if (!product) return res.status(404).json({ message: 'Product not found' });

  res.json(product);
});

app.post('/products', auth, (req, res) => {
  const { name, description, price, image, img, quantity, option, corpus, size, color, battery, tips, category } = req.body;

  if (!name || price == null) {
    return res.status(400).json({ message: 'name and price are required' });
  }

  if (Number(price) <= 0) {
    return res.status(400).json({ message: 'Price must be greater than 0' });
  }

  const products = readJsonFile(productsFile);

  const maxId = products.reduce((max, p) => {
    const n = typeof p.id === 'number' ? p.id : 0;
    return n > max ? n : max;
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
    sellerId: req.user.userId,
    sellerName: req.user.username,
    comments: [],
    averageRating: 0,
    createdAt: new Date().toISOString(),
  };

  products.push(newProduct);
  writeJsonFile(productsFile, products);

  res.status(201).json({ message: 'Product created successfully', product: newProduct });
});

app.put('/products/:id', auth, (req, res) => {
  const products = readJsonFile(productsFile);
  const idx = products.findIndex((p) => String(p.id) === req.params.id);

  if (idx === -1) return res.status(404).json({ message: 'Product not found' });

  const old = products[idx];
  const b = req.body;

  const updated = {
    ...old,
    name: b.name ? b.name.trim() : old.name,
    description: b.description != null ? b.description.trim() : (old.description || ''),
    price: b.price != null ? String(b.price) : old.price,
    image: b.image || b.img || old.image || '',
    img: b.img || b.image || old.img || '',
    quantity: b.quantity != null ? Number(b.quantity) : old.quantity,
    category: b.category || old.category || '',
    color: b.color || old.color || '',
    option: b.option || old.option || [],
    corpus: b.corpus || old.corpus || '',
    size: b.size || old.size || '',
    battery: b.battery || old.battery || '',
    tips: b.tips || old.tips || '',
  };

  if (!updated.name) return res.status(400).json({ message: 'Invalid product data' });
  if (Number(updated.price) <= 0) return res.status(400).json({ message: 'Price must be greater than 0' });
  if (updated.quantity < 0) return res.status(400).json({ message: 'Quantity cannot be negative' });

  products[idx] = updated;
  writeJsonFile(productsFile, products);

  res.json({ message: 'Product updated successfully', product: updated });
});

app.delete('/products/:id', auth, (req, res) => {
  const products = readJsonFile(productsFile);
  const product = products.find((p) => String(p.id) === req.params.id);

  if (!product) return res.status(404).json({ message: 'Product not found' });

  writeJsonFile(productsFile, products.filter((p) => String(p.id) !== req.params.id));

  res.json({ message: 'Product deleted successfully' });
});


app.post('/products/:id/comments', auth, (req, res) => {
  const { comment, rating } = req.body;

  if (!comment || rating == null) {
    return res.status(400).json({ message: 'comment and rating are required' });
  }

  const numRating = Number(rating);
  if (numRating < 1 || numRating > 5) {
    return res.status(400).json({ message: 'Rating must be between 1 and 5' });
  }

  const products = readJsonFile(productsFile);
  const idx = products.findIndex((p) => String(p.id) === req.params.id);

  if (idx === -1) return res.status(404).json({ message: 'Product not found' });

  const newComment = {
    id: generateId('comment'),
    userId: req.user.userId,
    username: req.user.username,
    comment: comment.trim(),
    rating: numRating,
    createdAt: new Date().toISOString(),
  };

  products[idx].comments.push(newComment);
  products[idx].averageRating = calculateAverageRating(products[idx].comments);

  writeJsonFile(productsFile, products);

  res.status(201).json({ message: 'Comment added successfully', product: products[idx] });
});


app.post('/products/:id/buy', auth, (req, res) => {
  const products = readJsonFile(productsFile);
  const purchases = readJsonFile(purchasesFile);
  const idx = products.findIndex((p) => String(p.id) === req.params.id);

  if (idx === -1) return res.status(404).json({ message: 'Product not found' });

  if (products[idx].quantity <= 0) {
    return res.status(400).json({ message: 'Product is out of stock' });
  }

  products[idx].quantity -= 1;

  const newPurchase = {
    id: generateId('purchase'),
    userId: req.user.userId,
    productId: products[idx].id,
    productName: products[idx].name,
    price: products[idx].price,
    purchaseDate: new Date().toISOString(),
  };

  purchases.push(newPurchase);
  writeJsonFile(productsFile, products);
  writeJsonFile(purchasesFile, purchases);

  res.status(201).json({ message: 'Product purchased successfully', purchase: newPurchase });
});

app.get('/purchases', auth, (req, res) => {
  const purchases = readJsonFile(purchasesFile);
  res.json(purchases.filter((p) => p.userId === req.user.userId));
});


app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
