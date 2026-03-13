# Simple Logger

A lightweight, easy-to-use logging library for Node.js applications.

## Features

- Simple API
- Multiple log levels (error, warn, info, debug)
- Console output
- Timestamp support
- Configurable formatting

## Installation

```bash
npm install simple-logger
```

## Usage

```javascript
const { Logger } = require('./simple-logger');

const logger = new Logger();

logger.info('Application started');
logger.warn('This is a warning');
logger.error('This is an error');
logger.debug('Debug information');
```

## API

### Logger(options)

Create a new logger instance.

#### Options

- `level` (string): Minimum log level ('error', 'warn', 'info', 'debug')
- `format` (string): Log format ('simple', 'detailed')

### Methods

- `error(message)`: Log error message
- `warn(message)`: Log warning message  
- `info(message)`: Log info message
- `debug(message)`: Log debug message