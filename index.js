const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('¡Funciona coño! Hola mundo de mierda desde Vercel');
});

app.get('/hola', (req, res) => {
  res.send('¡Hola! Ya estamos vivos en Vercel');
});

// Esto es lo clave para Vercel
module.exports = app;