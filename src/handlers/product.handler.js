const productService = require('../services/product.service');

function createProduct(req, res){
    const product = productService.addProduct(req.body);
    res.status(201).json(product);
}

function getProducts(req, res){
    res.json(productService.getProducts());
}

module.exports = { createProduct, getProducts };
