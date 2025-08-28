# Backend TypeScript Version

This is an improved TypeScript version of the original JavaScript backend with several key enhancements and architectural improvements.

## Key Improvements

### 1. TypeScript Integration

- Full TypeScript support with strict type checking
- Proper type definitions for all entities and API responses
- Better IDE support and code completion
- Improved code maintainability and refactoring capabilities

### 2. Enhanced Project Structure

- Clear separation of concerns with dedicated directories:
  - `controllers/`: Request handling and response formatting
  - `services/`: Business logic and data operations
  - `validators/`: Input validation and sanitization
  - `types/`: TypeScript interfaces and type definitions
  - `middleware/`: Express middleware functions
  - `routes/`: API route definitions

### 3. Better Error Handling

- Centralized error handling with custom error types
- Consistent error response format
- HTTP status codes properly mapped to error conditions
- Validation errors with detailed messages

### 4. Input Validation

- Comprehensive request validation for all endpoints
- Query parameter validation
- Request body validation
- Type-safe parameter handling

### 5. Improved Testing

- Jest test setup with TypeScript support
- Unit tests for routes and controllers
- Test coverage reporting
- Mocked service layer for isolated testing

### 6. Code Quality

- Consistent code style with TypeScript best practices
- Better documentation with JSDoc comments
- Modular and reusable code structure
- Improved logging system

### 7. Performance Optimizations

- Basic in-memory caching implementation
- Cached responses for frequently accessed data
- Configurable cache durations

### 8. Large Dataset Support

- **2000+ items** generated automatically on startup
- **1000 items per page** for better performance testing
- Automatic item generation script
- Diverse categories: Electronics, Furniture, Office Supplies, Appliances, Books, Clothing, Sports, Home & Garden, Tools, Automotive

## Data Generation

The backend automatically generates 2000 diverse items on startup if they don't exist. Items include:

- **Electronics**: Laptops, smartphones, monitors, etc. ($20 - $3000)
- **Furniture**: Chairs, desks, tables, etc. ($50 - $2000)
- **Office Supplies**: Pens, paper, folders, etc. ($5 - $200)
- **Appliances**: Refrigerators, microwaves, etc. ($30 - $1500)
- **Books**: Various genres ($10 - $150)
- **Clothing**: Shirts, pants, shoes, etc. ($15 - $500)
- **Sports**: Equipment and gear ($20 - $800)
- **Home & Garden**: Plants, tools, decorations ($10 - $1000)
- **Tools**: Hand tools, power tools ($15 - $500)
- **Automotive**: Parts and accessories ($25 - $2000)

## API Endpoints

### Items

- `GET /api/items` - Get paginated items (1000 per page)
- `GET /api/items?page=1&limit=1000` - Custom pagination
- `GET /api/items?q=search` - Search items by name
- `GET /api/items/:id` - Get item by ID
- `POST /api/items` - Create new item

### Stats

- `GET /api/stats` - Get statistics about items

## Getting Started

1. Install dependencies:

   ```bash
   npm install
   ```

2. Generate items (optional, happens automatically on startup):

   ```bash
   npm run generate-items
   ```

3. Run in development mode:

   ```bash
   npm run dev
   ```

4. Build for production:

   ```bash
   npm run build
   ```

5. Run tests:
   ```bash
   npm test
   ```

## Performance Testing

With 2000 items and 1000 per page, you can now properly test:

- Pagination performance
- Search functionality
- Virtualization benefits in the frontend
- Memory usage with large datasets

The system is designed to demonstrate the performance differences between regular rendering and virtualized lists in the frontend.
