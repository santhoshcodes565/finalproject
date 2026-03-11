exports.notFound = (req, res, next) => {
    res.status(404)
    next(new Error(`Not found: ${req.originalUrl}`))
}

exports.errorHandler = (err, req, res, next) => {
    let statusCode = res.statusCode === 200
        ? 500 : res.statusCode
    let message = err.message
    if (err.code === 11000) {
        message = `${Object.keys(err.keyValue)[0]} already exists`
        statusCode = 400
    }
    if (err.name === 'ValidationError') {
        message = Object.values(err.errors)
            .map(e => e.message).join(', ')
        statusCode = 400
    }
    res.status(statusCode).json({
        success: false,
        message,
        stack: process.env.NODE_ENV === 'development'
            ? err.stack : undefined
    })
}
