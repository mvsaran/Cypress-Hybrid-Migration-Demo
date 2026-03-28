const express = require('express');
const path = require('path');
const app = express();
const port = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// API login for fast checkout flow (Layer 1 API helper)
app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  if (username === 'standard_user' && password === 'secret_sauce') {
    res.json({ token: 'fake-jwt-token-huzzah' });
  } else {
    res.status(401).json({ error: 'Invalid credentials' });
  }
});

// View routes
app.get('/login', (req, res) => res.sendFile(path.join(__dirname, 'public/index.html')));
app.get('/products', (req, res) => res.sendFile(path.join(__dirname, 'public/products.html')));
app.get('/cart', (req, res) => res.sendFile(path.join(__dirname, 'public/cart.html')));
app.get('/checkout', (req, res) => res.sendFile(path.join(__dirname, 'public/checkout.html')));
app.get('/success', (req, res) => res.sendFile(path.join(__dirname, 'public/success.html')));

app.listen(port, () => {
  console.log(`Demo app listening at http://localhost:${port}`);
});
