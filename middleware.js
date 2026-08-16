
function appError(statusCode , message) {
    const error = new Error(message)
    error.statusCode(statusCode)
    return error
}

function errorHandler(err, req, res, next) {
    if(err.statusCode){
        console.log(err)
        res.status(err.statusCode).json({message : err.message})}
    console.log(err)
    res.status(500).json("something went wrong")
}

export default {appError, errorHandler}