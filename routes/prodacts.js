import express from "express"
import ctrlProducts from "../ctrl/prodactsCtrl.js"

const route = express.Router()

route.get("/products", ctrlProducts.getAllOCtrProducts)

export default { route}