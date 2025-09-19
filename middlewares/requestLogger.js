// Request logger middleware (bonus feature)
const requestLogger = (req, res, next) => {
  const startTime = Date.now();

  // Override res.end to capture response time
  const originalEnd = res.end;
  res.end = function(...args) {
    const endTime = Date.now();
    const responseTime = endTime - startTime;
    
    console.log(`${new Date().toISOString()} - ${req.method} ${req.originalUrl} - ${res.statusCode} - ${responseTime}ms`);
    
    originalEnd.apply(this, args);
  };

  next();
};

module.exports = requestLogger;
