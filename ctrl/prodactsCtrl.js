import route from "../routes/prodacts.js"
import serviceProducts from "../service.js"

async function getAllOCtrProducts() {
    try {
        const products = await serviceProducts.getAllProductsService()
        return products
    } catch (error) {
        next(error)
    }
}

export default {getAllOCtrProducts}
