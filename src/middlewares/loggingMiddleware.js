//Logging middleware
function logger(req, res, next) {
    //Get current timestamp, method and url
    const timestamp = new Date().toISOString();
    const method = req.method;
    const url = req.url;

    console.log(`[${timestamp}] ${method} ${url}`);
    //Call next middleware in the stack
    next();
}

//Export logging middleware
module.exports = logger;