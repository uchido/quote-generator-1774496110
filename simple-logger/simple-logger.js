const os = require('os');

class Logger {
    constructor(options = {}) {
        this.level = options.level || 'info';
        this.format = options.format || 'simple';
        this.levels = {
            error: 0,
            warn: 1,
            info: 2,
            debug: 3
        };
    }

    shouldLog(level) {
        return this.levels[level] <= this.levels[this.level];
    }

    formatMessage(level, message) {
        const timestamp = new Date().toISOString();
        const hostname = os.hostname();
        
        if (this.format === 'detailed') {
            return `[${timestamp}] [${level.toUpperCase()}] [${hostname}] ${message}`;
        }
        
        return `[${level.toUpperCase()}] ${message}`;
    }

    log(level, message) {
        if (!this.shouldLog(level)) {
            return;
        }

        const formattedMessage = this.formatMessage(level, message);
        
        switch (level) {
            case 'error':
                console.error(formattedMessage);
                break;
            case 'warn':
                console.warn(formattedMessage);
                break;
            case 'info':
                console.info(formattedMessage);
                break;
            case 'debug':
                console.debug(formattedMessage);
                break;
            default:
                console.log(formattedMessage);
        }
    }

    error(message) {
        this.log('error', message);
    }

    warn(message) {
        this.log('warn', message);
    }

    info(message) {
        this.log('info', message);
    }

    debug(message) {
        this.log('debug', message);
    }
}

module.exports = { Logger };