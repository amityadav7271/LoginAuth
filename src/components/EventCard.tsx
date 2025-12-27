import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import { toggleFavorite } from '../redux/slices/favoritesSlice';
import { Event } from '../redux/slices/favoritesSlice';

interface EventCardProps {
  event: Event;
  onPress?: () => void;
  onShare?: () => void;
  onFavoriteToggle?: () => void;
}

const EventCard: React.FC<EventCardProps> = ({ 
  event, 
  onPress, 
  onShare, 
  onFavoriteToggle 
}) => {
  const dispatch = useDispatch();
  const favoriteEvents = useSelector((state: RootState) => state.favorites.favoriteEvents);
  
  const isFavorite = favoriteEvents.some(favEvent => favEvent.id === event.id);

  const handleToggleFavorite = useCallback(() => {
    dispatch(toggleFavorite(event));
    if (onFavoriteToggle) {
      onFavoriteToggle();
    }
  }, [dispatch, event, onFavoriteToggle]);

  const handleShare = useCallback(() => {
    if (onShare) {
      onShare();
    }
  }, [onShare]);

  const formatDateRange = (startDate: string, endDate?: string) => {
    const start = new Date(startDate);
    const startFormatted = start.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });
    
    if (endDate) {
      const end = new Date(endDate);
      const endFormatted = end.toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
      return `${startFormatted} – ${endFormatted}`;
    }
    
    return startFormatted;
  };

  const formatTime = (timeString?: string) => {
    if (!timeString) return '';
    return timeString;
  };

  const formatPrice = (price?: string) => {
    if (!price) return '';
    return price;
  };

  const getPlaceholderColor = (eventType?: string) => {
    switch (eventType?.toLowerCase()) {
      case 'bachata':
        return '#FF6B6B';
      case 'salsa':
        return '#4ECDC4';
      case 'kizz':
      case 'kiz':
        return '#45B7D1';
      case 'party':
        return '#96CEB4';
      case 'workshop':
        return '#FFEAA7';
      case 'festival':
        return '#DDA0DD';
      default:
        return '#F0F0F0';
    }
  };

  return (
    <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.9}>
      <View style={styles.card}>
        {/* Event Image/Logo */}
        <View style={styles.imageContainer}>
          {event.image ? (
            <Image source={{ uri: event.image }} style={styles.image} />
          ) : (
            <View style={[styles.image, styles.placeholderImage, { backgroundColor: getPlaceholderColor(event.type) }]}>
              <Text style={styles.placeholderText}>{event.title.charAt(0)}</Text>
            </View>
          )}
        </View>

        {/* Event Content */}
        <View style={styles.content}>
          <View style={styles.mainInfo}>
            <Text style={styles.title} numberOfLines={1}>
              {event.title}
            </Text>
            <Text style={styles.dateRange}>
              {formatDateRange(event.date, event.endDate)}
            </Text>
            <Text style={styles.timePrice}>
              {formatTime(event.time)} {formatPrice(event.price)}
            </Text>
          </View>

          <View style={styles.tags}>
            {event.category && (
              <View style={styles.tag}>
                <Text style={styles.tagText}>{event.category}</Text>
              </View>
            )}
            {event.type && (
              <View style={styles.tag}>
                <Text style={styles.tagText}>{event.type}</Text>
              </View>
            )}
            {event.additionalTypes && event.additionalTypes.map((type, index) => (
              <View key={index} style={styles.tag}>
                <Text style={styles.tagText}>{type}</Text>
              </View>
            ))}
          </View>

          <Text style={styles.location} numberOfLines={1}>
            {event.location}
          </Text>
        </View>

        {/* Action Buttons */}
        <View style={styles.actions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleShare}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.shareIcon}>📤</Text>
          </TouchableOpacity>
          
          <TouchableOpacity
            style={styles.actionButton}
            onPress={handleToggleFavorite}
            hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
          >
            <Text style={styles.heartIcon}>
              {isFavorite ? '💚' : '🤍'}
            </Text>
          </TouchableOpacity>
        </View>

        {/* Arrow Indicator */}
        <TouchableOpacity style={styles.arrowContainer} onPress={onPress}>
          <Text style={styles.arrow}>→</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    marginBottom: 12,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    shadowColor: '#000000',
    shadowOffset: {
      width: 0,
      height: 1,
    },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    minHeight: 100,
  },
  imageContainer: {
    marginRight: 16,
  },
  image: {
    width: 60,
    height: 60,
    borderRadius: 8,
  },
  placeholderImage: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 20,
    fontWeight: '700',
    color: '#FFFFFF',
  },
  content: {
    flex: 1,
    paddingRight: 12,
  },
  mainInfo: {
    marginBottom: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 2,
  },
  dateRange: {
    fontSize: 12,
    color: '#4CAF50',
    marginBottom: 2,
  },
  timePrice: {
    fontSize: 12,
    color: '#666666',
  },
  tags: {
    flexDirection: 'row',
    marginBottom: 6,
    gap: 8,
  },
  tag: {
    backgroundColor: '#F5F5F5',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 4,
  },
  tagText: {
    fontSize: 10,
    color: '#666666',
    fontWeight: '500',
  },
  location: {
    fontSize: 12,
    color: '#999999',
  },
  actions: {
    flexDirection: 'column',
    alignItems: 'center',
    marginRight: 12,
    gap: 8,
  },
  actionButton: {
    padding: 4,
  },
  shareIcon: {
    fontSize: 16,
  },
  heartIcon: {
    fontSize: 16,
  },
  arrowContainer: {
    padding: 8,
  },
  arrow: {
    fontSize: 18,
    color: '#666666',
    fontWeight: '600',
  },
});

export default EventCard;