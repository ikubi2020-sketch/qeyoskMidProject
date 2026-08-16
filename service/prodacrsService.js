import producesDal from "../dal/productsDal.js"



async function getAllProductsService() {
    try {
        const products = await producesDal.getAllProducts()
        return products
    } catch (error) {
        throw error
    }
}

export default {getAllProductsService}