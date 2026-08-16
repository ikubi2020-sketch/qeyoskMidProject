import  db from "../db/mongoConnection.js"

const ordersCollection = db.collection("orders")

async function getAllOrders() {
    try {
        const orders = await ordersCollection.find()
        return orders
    } catch (error) {
        throw error
    }
}

async function postOrder(order) {
    try {
        const orders = await ordersCollection.insert(order)
        return orders
    } catch (error) {
        throw error
    }
}

export  default {getAllOrders, postOrder}