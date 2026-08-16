import { MongoClient } from "mongodb";

const client = new MongoClient(process.env.MONGO_URL)

try {
    await client.connect()
    console.log("mongoDB connected")
} catch (error) {
    console.log(error)
}

const db = client.db("orders")

export default {db}