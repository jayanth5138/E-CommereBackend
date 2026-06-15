const express = require('express');
const app = express();

app.use(express.json());

const productRoutes = require('./src/routes/product.routes');
const orderRoutes = require('./src/routes/order.routes');

app.use('/products', productRoutes);
app.use('/orders', orderRoutes);

module.exports = app;
