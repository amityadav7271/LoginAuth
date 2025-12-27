import React from 'react';
import Icon from './Icon';

interface TabIconProps {
  focused: boolean;
  color: string;
  size?: number;
}

// Tab Bar Icons matching your Figma design
export const SearchIcon: React.FC<TabIconProps> = ({focused, color, size = 24}) => (
  <Icon
    type="Feather"
    name="search"
    size={size}
    color={color}
    style={{opacity: focused ? 1 : 0.6}}
  />
);

export const EventsIcon: React.FC<TabIconProps> = ({focused, color, size = 24}) => (
  <Icon
    type="Fontisto"
    name="date"
    size={size}
    color={color}
    style={{opacity: focused ? 1 : 0.6}}
  />
);

export const FavoritesIcon: React.FC<TabIconProps> = ({focused, color, size = 24}) => (
  <Icon
    type="MaterialIcons"
    name={focused ? "favorite" : "favorite-border"}
    size={size}
    color={color}
  />
);

export const ProfileIcon: React.FC<TabIconProps> = ({focused, color, size = 24}) => (
  <Icon
    type="MaterialIcons"
    name={focused ? "person" : "person-outline"}
    size={size}
    color={color}
  />
);

// Event Card Icons
export const ShareIcon: React.FC<{color?: string; size?: number}> = ({
  color = '#666',
  size = 20,
}) => (
  <Icon type="Feather" name="share" size={size} color={color} />
);

export const HeartIcon: React.FC<{
  filled?: boolean;
  color?: string;
  size?: number;
}> = ({filled = false, color = '#666', size = 20}) => (
  <Icon
    type="MaterialIcons"
    name={filled ? 'favorite' : 'favorite-border'}
    size={size}
    color={filled ? '#FF6B6B' : color}
  />
);

export const LocationIcon: React.FC<{color?: string; size?: number}> = ({
  color = '#666',
  size = 16,
}) => (
  <Icon type="MaterialIcons" name="location-on" size={size} color={color} />
);

export const CalendarIcon: React.FC<{color?: string; size?: number}> = ({
  color = '#666',
  size = 16,
}) => (
  <Icon type="MaterialIcons" name="event" size={size} color={color} />
);

export const ClockIcon: React.FC<{color?: string; size?: number}> = ({
  color = '#666',
  size = 16,
}) => (
  <Icon type="MaterialIcons" name="access-time" size={size} color={color} />
);

export const EuroIcon: React.FC<{color?: string; size?: number}> = ({
  color = '#666',
  size = 16,
}) => (
  <Icon type="MaterialIcons" name="euro" size={size} color={color} />
);

// Navigation Icons
export const ArrowRightIcon: React.FC<{color?: string; size?: number}> = ({
  color = '#666',
  size = 20,
}) => (
  <Icon type="MaterialIcons" name="keyboard-arrow-right" size={size} color={color} />
);

export const BackIcon: React.FC<{color?: string; size?: number}> = ({
  color = '#000',
  size = 24,
}) => (
  <Icon type="MaterialIcons" name="arrow-back" size={size} color={color} />
);