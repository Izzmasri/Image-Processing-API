# Image Processing API

A RESTful API for image processing operations built with Node.js, TypeScript, and Express. This API allows you to upload, retrieve, and resize images on the fly.

## Features

- Upload images to the server
- Retrieve original images
- Resize images with custom dimensions
- Built with TypeScript for type safety
- Comprehensive test suite with Jasmine
- Image processing using Sharp for high performance
- File upload handling with Multer
- Environment-based configuration

## Prerequisites

- Node.js (v14 or higher)
- npm (v6 or higher) or yarn
- TypeScript (v4 or higher)


## API Endpoints

### Upload Image
- **POST** `/api/v1/upload`
  - Upload an image to the server
  - Content-Type: multipart/form-data
  - Form field name: 'image'

### Get Original Image
- **GET** `/api/v1/:filename`
  - Retrieve the original image by filename

### Resize Image
- **GET** `/api/v1/resize/:filename?width=200&height=200`
  - Resize an image to the specified dimensions
  - Query Parameters:
    - `width`: (required) Desired width in pixels
    - `height`: (required) Desired height in pixels

## Running the Application

### Development Mode
```bash
# Start the development server with hot-reload
npm run dev
```

### Production Mode
```bash
# Build the TypeScript code
npm run build

# Start the production server
npm start
```

The API will be available at `http://localhost:3000` (or the port specified in your `.env` file).

## Testing

Run the test suite using:

```bash
# Run all tests
npm test

# Run tests with coverage
npm run test:coverage
```

## Project Structure

```
src/
├── config/           # Configuration files
│   ├── multer.ts    # File upload configuration
│   └── sharp.ts     # Image processing configuration
├── controllers/      # Request handlers
├── routes/          # API route definitions
├── services/        # Business logic
└── server.ts        # Application entry point

uploads/             # Directory for uploaded images
```
