# Web Shop Local API

This project sets up a local API for a web shop using Express, duplicating the back-end functionality from the Course API. The existing front-end code has been updated to call this new local API on localhost rather than the Course API, ensuring that all features such as adding, editing, and deleting products, pagination, and loading spinners continue to work seamlessly.

## Table of Contents
- [Features](#features)
- [Webpack Integration](#webpack-integration)
- [Middleware](#middleware)
- [API Endpoints](#api-endpoints)
- [Setup and Running](#setup-and-running)

## Features

✨ **Product Management**: Add, edit, retrieve, and delete products.  
📄 **Pagination**: Handle paginated lists of products with page numbers and a per-page selector.  
🔄 **Loading Indicators**: Display a spinner while waiting for API responses.  
❗ **Error Handling**: Show messages returned from the API on the front end.  

## Webpack Integration

The project now uses Webpack for bundling and managing assets. This addition brings several benefits:

- 📦 **Module Bundling**: Efficiently bundles JavaScript modules and their dependencies.
- 🖼️ **Asset Management**: Handles various asset types (CSS, images, fonts) in the build process.
- 🚀 **Development Server**: Provides a webpack-dev-server for rapid development with hot reloading.
- 🔪 **Code Splitting**: Allows for splitting code into smaller chunks for better performance.
- ⚡ **Optimization**: Minifies and optimizes the bundle for production.

## Middleware

- **JSON Parsing**: Parses incoming JSON requests.
- **Static Assets**: Serves static files from specified directories.
- **Logging**: Logs requests and responses using Winston.
- **Validation**: Validates request data using express-validator.
- **Error Handling**: Custom middleware for handling NotFound and Conflict errors.

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/products` | Search for products with pagination |
| POST   | `/api/products` | Create a new product |
| GET    | `/api/products/:product_id` | Retrieve details of a specific product |
| PUT    | `/api/products/:product_id` | Update a specific product |
| DELETE | `/api/products/:product_id` | Delete a specific product |

## Setup and Running

1. Clone the repository
   ```
   git clone <repository-url>
   ```

2. Install dependencies
   ```
   npm install
   ```

3. Start the development server
   ```
   npm run dev
   ```

4. For production build
   ```
   npm run build
   ```

5. Serve the production build
   ```
   npm run serve
   ```

---

By following these guidelines, you can set up and run your local API for the web shop project, ensuring all functionalities from the Course API are retained, with the added benefits of Webpack for improved development workflow and optimized production builds.
