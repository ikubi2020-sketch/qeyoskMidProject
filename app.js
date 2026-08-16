import express from "express"
import prodactsRout from "./routes/prodacts.js"
import ordersRout from "./routes/orders.js"
import dotenv from "dotenv/config"
import middleware from "./middleware.js"




const PORT = process.env.PORT 

const app = express()

app.use(express.json())

app.use("/api" , prodactsRout.route)

app.use("/api", ordersRout.route)

app.use(middleware.errorHandler)

app.listen(PORT, (req, res)=>{
    console.log(`server running ao port ${PORT}`)
})