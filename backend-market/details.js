const fs = require('fs');
const path = require('path');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_key';

function readJsonFile(filePath) {
    const data = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(data || '[]');
}

function writeJsonFile(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

function sendJson(res, statusCode, data) {
    res.writeHead(statusCode, {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type, Authorization'
    });
    res.end(JSON.stringify(data));
}

async function parseBody(req) {
    return await new Promise((resolve, reject) => {
        let body = '';

        req.on('data', (chunk) => {
            body += chunk.toString();
        });

        req.on('end', () => {
            try {
                resolve(body ? JSON.parse(body) : {});
            } catch(e) {
                reject(e);
            }
        });
    });
}

async function hashPassword(password) {
    return bcrypt.hash(password, 10);
}

async function comparePassword(password, hash) {
    return bcrypt.compare(password, hash);
}

function generateId(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.floor(Math.random() * 10000)}`;
}

function createToken(user) {
    return jwt.sign(
        {
            userId: user.id,
            username: user.username,
            email: user.email
        },
        JWT_SECRET,
        { expiresIn: '7d' }
    );
}

function getTokenFromHeaders(req) {
    const authHeader = req.headers.authorization;

    if (!authHeader) return null;

    const parts = authHeader.split(' ');
    if (parts.length !== 2) return null;

    const [type, token] = parts;
    if (type !== 'Bearer') return null;

    return token;
}

function verifyToken(req) {
    const token = getTokenFromHeaders(req);

    if (!token) {
        throw new Error('Error token');
    }

    return jwt.verify(token, JWT_SECRET);
}

function calculateAverageRating(comments) {
    if (!comments || comments.length === 0) return 0;

    const total = comments.reduce((sum, comment) => sum + Number(comment.rating), 0);
    return Number((total / comments.length).toFixed(1));
}

function matchDynamicRoute(pathname, basePath) {
    return pathname.startsWith(basePath + '/');
}

function getIdFromPath(pathname) {
    const parts = pathname.split('/').filter(Boolean);
    return parts[parts.length - 1];
}

module.exports = {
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
};
