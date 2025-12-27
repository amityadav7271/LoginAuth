# React Native Vector Icons Setup

This project is configured with `react-native-vector-icons` to match the Figma design icons.

## ✅ Setup Complete

The following setup has been completed:

### Android Configuration
- ✅ Font files copied to `android/app/src/main/assets/fonts/`
- ✅ `build.gradle` updated with vector icons configuration
- ✅ All icon fonts included: AntDesign, Feather, MaterialIcons, MaterialCommunityIcons, etc.

### iOS Configuration
- ✅ Font files copied to iOS project
- ✅ `Podfile` updated with RNVectorIcons pod
- ✅ `Info.plist` updated with UIAppFonts array
- ✅ Pods installed successfully

## 🎯 Available Icon Components

### Tab Bar Icons (matching Figma design)
```tsx
import { SearchIcon, EventsIcon, FavoritesIcon, ProfileIcon } from './src/components';

// Usage in tab navigator
<SearchIcon focused={true} color="#007AFF" size={24} />
<EventsIcon focused={false} color="#666" size={24} />
<FavoritesIcon focused={true} color="#FF6B6B" size={24} />
<ProfileIcon focused={false} color="#666" size={24} />
```

### Event Card Icons
```tsx
import { 
  ShareIcon, 
  HeartIcon, 
  LocationIcon, 
  CalendarIcon, 
  ClockIcon, 
  EuroIcon,
  ArrowRightIcon 
} from './src/components';

// Usage in event cards
<ShareIcon color="#666" size={20} />
<HeartIcon filled={true} color="#FF6B6B" size={20} />
<LocationIcon color="#666" size={16} />
<CalendarIcon color="#666" size={16} />
<ClockIcon color="#666" size={16} />
<EuroIcon color="#666" size={16} />
<ArrowRightIcon color="#666" size={20} />
```

### Custom Icon Usage
```tsx
import { Icon } from './src/components';

// Use any icon from any icon family
<Icon type="MaterialIcons" name="dance" size={30} color="#FF6B6B" />
<Icon type="MaterialCommunityIcons" name="music" size={30} color="#4CAF50" />
<Icon type="Feather" name="users" size={30} color="#2196F3" />
<Icon type="FontAwesome5" name="cocktail" size={30} color="#FF9800" />
```

## 📱 Icon Families Available

- **AntDesign** - Clean, modern icons
- **Feather** - Beautiful, minimalist icons (great for UI)
- **MaterialIcons** - Google Material Design icons
- **MaterialCommunityIcons** - Extended Material Design icons
- **FontAwesome5** - Popular icon library
- **Ionicons** - iOS-style icons
- **Entypo** - Social and UI icons
- **EvilIcons** - Simple line icons
- **Foundation** - Zurb Foundation icons
- **Octicons** - GitHub's icon font
- **SimpleLineIcons** - Simple line-style icons
- **Zocial** - Social media icons

## 🚀 Running the Project

### For iOS:
```bash
npm run ios
# or
yarn ios
```

### For Android:
```bash
npm run android
# or
yarn android
```

## 🔧 Troubleshooting

### If icons don't show on iOS:
1. Clean build: `cd ios && xcodebuild clean`
2. Reinstall pods: `cd ios && pod install`
3. Rebuild: `npm run ios`

### If icons don't show on Android:
1. Clean build: `cd android && ./gradlew clean`
2. Rebuild: `npm run android`

### Re-run setup if needed:
```bash
npm run setup-icons
cd ios && pod install
```

## 📖 Icon Reference

To find icon names, visit:
- [Material Icons](https://fonts.google.com/icons)
- [Material Community Icons](https://materialdesignicons.com/)
- [Feather Icons](https://feathericons.com/)
- [FontAwesome Icons](https://fontawesome.com/icons)
- [React Native Vector Icons Directory](https://oblador.github.io/react-native-vector-icons/)

## 🎨 Matching Figma Design

The icon components are specifically designed to match your Figma design:

- **Search Tab**: Feather search icon
- **Events Tab**: Material calendar icon
- **Favorites Tab**: Material heart icons (filled/outline)
- **Profile Tab**: Material person icons (filled/outline)
- **Event Cards**: Material location, calendar, clock, euro icons
- **Navigation**: Material arrow icons
- **Actions**: Feather share icon

All icons support customizable size, color, and styling to match your design system.