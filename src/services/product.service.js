const products = require('../models/product.model');

function addProduct(data){
    products.push(data);
    return data;
}

function getProducts(){
    return products;
}

module.exports = { addProduct, getProducts };
