const orderService = require('../services/order.service');

function createOrder(req, res){
    const order = orderService.addOrder(req.body);
    res.status(201).json(order);
}

function getOrders(req, res){
    res.json(orderService.getOrders());
}

module.exports = { createOrder, getOrders };
