const orders = require('../models/order.model');

function addOrder(data){
    orders.push(data);
    return data;
}

function getOrders(){
    return orders;
}

module.exports = { addOrder, getOrders };
