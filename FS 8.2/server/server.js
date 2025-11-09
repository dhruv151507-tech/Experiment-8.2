import express from 'express';
import cors from 'cors';
import jwt from 'jsonwebtoken';
import dotenv from 'dotenv';
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;
const CLIENT_ORIGIN = process.env.CLIENT_ORIGIN || 'http://localhost:5173';
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret_change_me';

app.use(cors({ origin: CLIENT_ORIGIN }));
app.use(express.json());

// --- Fake user store (demo) ---
const DEMO_USER = {
  id: 'u1',
  name: 'Demo User',
  email: 'demo@site.com',
  // password is 'secret123' (don't store plaintext in real apps)
  password: 'secret123'
};

// Issue JWT
function signToken(user) {
  return jwt.sign(
    { sub: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: '1h' }
  );
}

// Auth middleware
function authRequired(req, res, next) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : null;
  if (!token) return res.status(401).json({ error: 'Missing token' });
  try {
    const payload = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
}

// Health
app.get('/health', (req, res) => res.json({ ok: true }));

// Login
app.post('/api/login', (req, res) => {
  const { email, password } = req.body || {};
  if (email === DEMO_USER.email && password === DEMO_USER.password) {
    const token = signToken(DEMO_USER);
    return res.json({ token, user: { id: DEMO_USER.id, name: DEMO_USER.name, email: DEMO_USER.email } });
  }
  return res.status(401).json({ error: 'Invalid credentials' });
});

// Protected current user
app.get('/api/auth/me', authRequired, (req, res) => {
  res.json({ id: req.user.sub, name: req.user.name, email: req.user.email });
});

// Another protected resource example
app.get('/api/notes', authRequired, (req, res) => {
  res.json([
    { id: 'n1', text: 'This is a protected note', owner: req.user.email },
    { id: 'n2', text: 'Only visible with a valid JWT', owner: req.user.email }
  ]);
});

app.listen(PORT, () => {
  console.log(`✅ API listening on http://localhost:${PORT}`);
  console.log(`   CORS origin: ${CLIENT_ORIGIN}`);
});
