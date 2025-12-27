# LoginAuthApp - React Native Events App

A production-ready React Native application built with TypeScript, Redux Toolkit, and React Navigation. The app features user authentication, event listing, and favorites management with a clean, scalable architecture.

## Features

- 🔐 **User Authentication** - Login with email/password
- 📅 **Events Listing** - Browse available events with pull-to-refresh
- ❤️ **Favorites Management** - Add/remove events from favorites with heart icon toggle
- 🎨 **Modern UI** - Clean design with proper spacing, typography, and colors
- 📱 **Cross-Platform** - Runs on both Android and iOS
- 🔄 **State Management** - Redux Toolkit for predictable state management
- 🌐 **API Integration** - Axios with interceptors and error handling
- 🧭 **Navigation** - React Navigation with Auth and App stacks

## Tech Stack

- **React Native** 0.83.1
- **TypeScript** - Type-safe development
- **Redux Toolkit** - State management
- **React Navigation** - Navigation solution
- **Axios** - HTTP client
- **React Hooks** - Functional components only

## Project Structure

```
src/
├── api/
│   ├── axios.ts              # Axios configuration with interceptors
│   └── services/
│       ├── authService.ts    # Authentication API calls
│       └── eventsService.ts  # Events API calls
├── components/
│   ├── Button.tsx           # Reusable button component
│   ├── Input.tsx            # Reusable input component
│   └── EventCard.tsx        # Event card with favorite toggle
├── navigation/
│   ├── AuthStack.tsx        # Authentication navigation
│   ├── AppStack.tsx         # Main app navigation
│   └── RootNavigator.tsx    # Root navigation container
├── redux/
│   ├── store.ts             # Redux store configuration
│   └── slices/
│       ├── authSlice.ts     # Authentication state
│       ├── eventsSlice.ts   # Events state
│       └── favoritesSlice.ts # Favorites state
├── screens/
│   ├── LoginScreen.tsx      # Login screen
│   ├── EventsListScreen.tsx # Events listing screen
│   └── FavoritesScreen.tsx  # Favorites screen
├── utils/
│   ├── constants.ts         # App constants (colors, typography, etc.)
│   └── helpers.ts           # Utility functions
└── assets/                  # Images and other assets
```

## Setup Instructions

### Prerequisites

- Node.js >= 20
- React Native CLI
- Android Studio (for Android development)
- Xcode (for iOS development)

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **iOS Setup**
   ```bash
   bundle install
   bundle exec pod install
   ```

3. **Configure API Base URL**
   
   Update the API base URL in `src/api/axios.ts`:
   ```typescript
   const BASE_URL = 'https://your-api-url.com'; // Replace with your actual API URL
   ```

### Running the App

#### Android
```bash
npm run android
```

#### iOS
```bash
npm run ios
```

#### Start Metro Bundler
```bash
npm start
```

## API Integration

The app is configured to work with REST APIs. Update the following files with your actual API endpoints:

### Authentication API
- **Endpoint**: `POST /auth/login`
- **Request**: `{ email: string, password: string }`
- **Response**: `{ user: User, token: string }`

### Events API
- **Endpoint**: `GET /events`
- **Response**: `Event[]`

### API Configuration

1. Update `src/api/axios.ts` with your base URL
2. Modify API service files in `src/api/services/` to match your API structure
3. Update TypeScript interfaces to match your API responses

## State Management

The app uses Redux Toolkit with the following slices:

- **authSlice**: User authentication state
- **eventsSlice**: Events data and loading states
- **favoritesSlice**: User's favorite events

## Key Features Implementation

### Authentication Flow
- Login form with validation
- Token storage in memory
- Automatic navigation after successful login
- Global error handling

### Events Management
- FlatList with performance optimizations
- Pull-to-refresh functionality
- Loading and error states
- Heart icon toggle for favorites

### Favorites System
- Redux-based state management
- Persistent favorites across app sessions
- Toggle functionality with visual feedback

## Performance Optimizations

- **FlatList** with `removeClippedSubviews`, `maxToRenderPerBatch`, and `windowSize`
- **useMemo** and **useCallback** for preventing unnecessary re-renders
- **Key extraction** for efficient list rendering
- **Lazy loading** of screens

## Development Guidelines

### Code Style
- Use functional components with React Hooks
- Follow TypeScript best practices
- Use proper prop types and interfaces
- Implement proper error handling

### Component Structure
- Keep components small and focused
- Use composition over inheritance
- Implement proper prop validation
- Follow consistent naming conventions

## Testing

```bash
npm test
```

## Linting

```bash
npm run lint
```

## Troubleshooting

### Common Issues

1. **Metro bundler issues**
   ```bash
   npx react-native start --reset-cache
   ```

2. **Android build issues**
   ```bash
   cd android && ./gradlew clean && cd ..
   ```

3. **iOS build issues**
   ```bash
   bundle exec pod install
   ```

4. **API connection issues**
   - Verify the API base URL in `src/api/axios.ts`
   - Check network connectivity
   - Verify API endpoints are accessible

## Contributing

1. Follow the existing code style and structure
2. Add proper TypeScript types
3. Include error handling
4. Test on both platforms
5. Update documentation as needed

## License

This project is private and proprietary.

---

**Note**: This app is production-ready but requires proper API endpoints to be configured. Update the API configuration files with your actual backend URLs and authentication flow.