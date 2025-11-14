# Pokemon App

A full-stack Next.js application that displays all 1302 Pokemon from the PokeAPI with intelligent caching, search, and filtering capabilities.

## 🚀 Features

- **Complete Pokemon Database**: Fetches and displays all 1302 Pokemon from PokeAPI
- **Smart Caching**: Multi-layer caching system (memory + file system) for optimal performance
- **Concurrent Processing**: Intelligent API request chunking to handle large datasets efficiently
- **Search & Filter**: Real-time search by name and filter by Pokemon type
- **Responsive Design**: Material UI components with mobile-first design
- **Type Safety**: Full TypeScript implementation with Zod schema validation
- **Testing Suite**: Comprehensive Jest test coverage for all critical functionality

## 🛠 Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **UI Library**: Material UI v5 with Emotion
- **State Management**: React hooks (useState, useMemo, useCallback)
- **API Integration**: Axios for HTTP requests
- **Schema Validation**: Zod for runtime type checking
- **Testing**: Jest + React Testing Library
- **Logging**: Pino structured logging
- **Caching**: Custom multi-layer caching solution

## 🏗 Architecture

The application follows a **Controller-Service-Repository** pattern:

```
src/
├── app/                    # Next.js App Router
│   ├── api/pokemons/       # API endpoints
│   ├── layout.tsx          # Root layout with Material UI setup
│   └── page.tsx            # Main application page
├── components/             # React components
│   ├── PokemonCard.tsx     # Individual Pokemon card
│   ├── SearchAndFilters.tsx # Search and filter controls
│   └── ThemeProvider.tsx   # Material UI theme wrapper
├── lib/
│   ├── constants.ts        # Application constants
│   ├── logger.ts           # Pino logger configuration
│   ├── repositories/       # Data access layer
│   │   └── pokemon.repository.ts
│   ├── services/           # Business logic layer
│   │   └── pokemon.service.ts
│   ├── schemas/            # Zod validation schemas
│   │   └── pokemon.schema.ts
│   ├── types/              # TypeScript type definitions
│   │   └── pokemon.types.ts
│   └── utils/              # Utility functions
│       ├── cache.ts        # Multi-layer caching
│       └── concurrency.ts  # Concurrent processing
└── scripts/
    └── fetch-pokemon.ts    # Pre-build data fetching script
```

## 📦 Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd pokemon-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Open the application**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔧 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build production application
- `npm run start` - Start production server
- `npm test` - Run test suite
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues
- `npm run typecheck` - Run TypeScript compiler checks
- `npm run fetch-pokemon` - Pre-fetch Pokemon data (runs automatically on build)

## 🎯 Core Components

### Pokemon Service (`src/lib/services/pokemon.service.ts`)
- Orchestrates Pokemon data fetching and processing
- Implements intelligent caching strategy
- Handles concurrent API requests in configurable chunks
- Transforms raw API data to application format

### Pokemon Repository (`src/lib/repositories/pokemon.repository.ts`)
- Direct interface to PokeAPI
- Handles HTTP requests and error management
- Validates API responses with Zod schemas

### Cache System (`src/lib/utils/cache.ts`)
- **Memory Cache**: Fast in-memory storage for runtime performance
- **File Cache**: Persistent storage for data across application restarts
- **Unified Interface**: Automatic fallback from memory to file cache

### Concurrency Control (`src/lib/utils/concurrency.ts`)
- Processes large datasets in configurable chunks (default: 50 concurrent requests)
- Prevents API rate limiting and connection saturation
- Maintains data integrity across parallel processing

## 🧪 Testing

The application includes comprehensive test coverage:

- **Unit Tests**: Service and repository logic
- **Component Tests**: React component rendering and interaction
- **Utility Tests**: Caching and concurrency utilities
- **Integration Tests**: Complete data flow validation

Run tests:
```bash
npm test                # Run all tests
npm run test:watch      # Watch mode
npm run test:coverage   # Coverage report
```

## ⚙️ Configuration

### Environment Variables
No environment variables required - the application uses public PokeAPI endpoints.

### Constants (`src/lib/constants.ts`)
- `CONCURRENT_REQUESTS_CHUNK_SIZE`: Number of parallel API requests (default: 50)
- `ITEMS_PER_PAGE`: Pokemon displayed per page (default: 24)
- `POKEMON_CARD_IMAGE_HEIGHT`: Card image height in pixels (default: 200)

### Caching
- **Memory Cache**: Stores transformed Pokemon data in runtime memory
- **File Cache**: Saves data to `data/pokemon-cache.json`
- **Cache Strategy**: Memory-first with file fallback

## 📊 Performance Features

1. **Intelligent Data Loading**: Pre-fetches Pokemon data during build process
2. **Chunked Concurrency**: Processes 1302 Pokemon in configurable batches
3. **Multi-layer Caching**: Minimizes API calls with persistent caching
4. **Optimized Rendering**: React.memo and useMemo for component optimization
5. **Client-side Pagination**: Smooth navigation without server requests

## 🚢 Deployment

This app is optimized for **Vercel deployment**:

1. **Push to GitHub**: `git push origin main`
2. **Connect to Vercel**: Import repository at [vercel.com](https://vercel.com)  
3. **Deploy**: Automatic deployment with zero configuration

No additional setup needed - Vercel auto-detects Next.js and handles the build process including Pokemon data fetching.

## 🐛 Troubleshooting

### Common Issues

**Build fails during Pokemon data fetch**:
- Check internet connection
- Verify PokeAPI availability
- Run `npm run fetch-pokemon` manually

**Tests failing**:
- Ensure all dependencies are installed
- Clear Jest cache: `npx jest --clearCache`
- Check Node.js version compatibility (requires Node 18+)

**Memory issues with large dataset**:
- Adjust `CONCURRENT_REQUESTS_CHUNK_SIZE` in constants
- Increase Node.js memory limit: `node --max-old-space-size=4096`

## 📝 API Endpoints

### Internal API Routes

- `GET /api/pokemons` - Returns all Pokemon data with caching

### External Dependencies

- [PokeAPI](https://pokeapi.co/) - Pokemon data source
  - `GET https://pokeapi.co/api/v2/pokemon?limit=1302` - Pokemon list
  - `GET https://pokeapi.co/api/v2/pokemon/{id}` - Individual Pokemon details

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open Pull Request

## 📄 License

This project is created as a technical challenge demonstration.

## 🚀 Production Considerations

This implementation is optimized for a take-home exercise. For a production environment at scale, consider:

### Scalability Enhancements
1. **Serverless Workers**
   - Use Vercel Cron Jobs or AWS Lambda + EventBridge
   - Schedule periodic cache refresh (e.g., daily)
   - Separate data fetching from API serving

2. **Advanced Caching**
   - **DynamoDB**: For distributed caching across serverless functions
   - **ElastiCache (Redis)**: For ultra-low latency requirements
   - **CDN Caching**: CloudFront or Vercel Edge for global distribution

3. **Orchestration**
   - **Step Functions**: For complex multi-stage data processing
   - Parallel processing of Pokemon batches
   - Better error handling and retry logic

4. **Monitoring & Observability**
   - Integrate Pino logs with Datadog or CloudWatch
   - Set up error tracking with Sentry
   - Monitor API latency and cache hit rates

5. **Infrastructure as Code**
   - Serverless Framework or AWS CDK for reproducible infrastructure
   - Automated deployment pipelines
   - Environment-specific configurations

6. **State Management**
   - For this single-page application, local React state with useState is sufficient
   - For larger applications with multiple pages and complex state interactions, implement **Zustand** or Redux Toolkit for global state management
   - Benefits of adopting Zustand for scaled applications:
     - Cleaner state updates without prop drilling
     - Minimal boilerplate compared to Redux
     - Better DevTools integration
     - Easier testing with predictable state
     - Small bundle size (~1KB)
     - Persistence capabilities with middleware for localStorage/sessionStorage


## 🎮 Usage

1. **Browse Pokemon**: Scroll through the complete Pokemon collection
2. **Search**: Use the search bar to find Pokemon by name
3. **Filter**: Select Pokemon types from the dropdown filter
4. **Navigate**: Use pagination controls to browse pages
5. **View Details**: Each card shows Pokemon name, types, and official artwork

Enjoy exploring the world of Pokemon! 🌟