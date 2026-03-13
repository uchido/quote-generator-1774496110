const { Logger } = require('./simple-logger');

// Example usage
const logger = new Logger({
    level: 'debug',
    format: 'detailed'
});

console.log('=== Simple Logger Demo ===\n');

logger.info('Application started');
logger.warn('This is a warning message');
logger.error('This is an error message');
logger.debug('Debug information about the application state');

console.log('\n=== Using Simple Format ===\n');

const simpleLogger = new Logger({
    level: 'info',
    format: 'simple'
});

simpleLogger.info('Info message in simple format');
simpleLogger.debug('This debug message will not show (level is info)');
simpleLogger.error('Error message in simple format');

console.log('\n=== Demo completed ===');