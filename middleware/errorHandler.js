const errorHandler = (err, req, res, next) => {
    console.error('Error caught by middleware:', err.message);

    const statusCode = err.statusCode || 500;
    res.statusCode(statusCode).send(`something went wrong: ${err.message}`)
};

module.exports = errorHandler;