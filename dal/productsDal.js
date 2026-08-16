import client from "../db/supaBaseConnection.js"
import middleware from "../middleware.js"


const productsDb = client

async function getAllProducts() {
    try {
        const {data, error} = await productsDb.find("productsMid").select()
        if(error){throw middleware.appError(`error in dal layer ${error}`)}
        return data
    } catch (error) {
        throw error
    }
}


export default {getAllProducts}