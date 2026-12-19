# Generate Mega JSON

Automated collection, validation and publication of historical Brazilian Mega-Sena lottery results.

## Features

- Incremental synchronization of lottery results
- Historical data stored in JSON format
- Data normalization and validation
- Duplicate detection
- Contest sequence validation
- Calendar date validation
- Atomic file replacement
- Idempotent updates
- Automated unit tests
- Zero external dependencies

## Requirements

- Node.js 24 or later
- Git

## Usage

```bash
npm start
```

## Running tests

```bash
npm test
```

## Project structure

```text
generate-mega-json/
├── data/
│   └── lottery-results.json
├── src/
│   ├── api-client.js
│   ├── normalizer.js
│   ├── validator.js
│   ├── storage.js
│   └── sync.js
├── test/
│   ├── normalizer.test.js
│   └── validator.test.js
├── index.js
├── package.json
├── .gitignore
└── README.md
```

## Data source

The project retrieves lottery results from the unofficial Loterias Caixa API.

## Purpose

To provide a centralized, publicly accessible JSON dataset for statistical analysis, research and application development.

This project is independent and is not affiliated with Caixa Econômica Federal.

## Author

Sergio Silva
