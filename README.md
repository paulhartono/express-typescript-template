# Express TypeScript API Template

A production-ready Express.js API template with TypeScript, testing setup, and Docker support.

## Features

- Express.js with TypeScript
- ESLint and Prettier for code formatting
- Vitest for unit and integration testing
- Docker and Docker Compose support
- Environment variables management with dotenv
- Hot reloading for development
- Built-in status endpoint
- Complete test setup with coverage reports

## Prerequisites

- Node.js 20 LTS or higher
- npm or yarn
- Docker (optional, for containerization)

## Getting Started

1. Clone the repository:

   ```bash
   git clone https://github.com/paulhartono/express-typescript-template.git
   cd express-typescript-template
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the root directory:

   ```
   PORT=3000
   NODE_ENV=development
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The server will start at http://localhost:3000 with hot reloading enabled.

## Available Scripts

- `npm run dev` - Start the development server with hot reloading
- `npm run build` - Build the TypeScript code
- `npm start` - Start the production server
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run format` - Format code with Prettier
- `npm run docker:build` - Build Docker image
- `npm run docker:run` - Run Docker container

## Docker Support

### Using Docker

1. Build the image:

   ```bash
   npm run docker:build
   ```

2. Run the container:
   ```bash
   npm run docker:run
   ```

### Using Docker Compose

1. Start the services:

   ```bash
   docker-compose up
   ```

2. Stop the services:
   ```bash
   docker-compose down
   ```

## API Endpoints

- GET `/status` - Returns the API status and timestamp

## Project Structure

```
.
├── src/
│   ├── app.ts         # Express app setup
│   └── app.test.ts    # Tests for the app
├── .env               # Environment variables
├── .eslintrc.json    # ESLint configuration
├── .prettierrc       # Prettier configuration
├── Dockerfile        # Docker configuration
├── docker-compose.yml # Docker Compose configuration
├── package.json      # Project dependencies and scripts
└── tsconfig.json    # TypeScript configuration
```

## Testing

The template includes a complete test setup using Vitest. Tests are located in the `src` directory alongside the files they test.

Run tests:

```bash
npm test
```

Generate coverage report:

```bash
npm run test:coverage
```

## Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a new Pull Request

## License

This project is licensed under the ISC License.
