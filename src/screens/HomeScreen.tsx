import React, { useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../redux/store';
import EventCard from '../components/EventCard';
import { mockEvents } from '../utils/mockData';
import { SafeAreaView } from 'react-native-safe-area-context';

interface AuthState {
  user: any;
  token: string | null;
  isLoading: boolean;
  error: string | null;
  isAuthenticated: boolean;
}

const HomeScreen: React.FC = () => {
  const authState = useSelector((state: RootState) => state.auth) as AuthState;
  const userName = authState.user?.name || 'Renzo';

  const handleEventPress = useCallback((eventId: string) => {
    console.log('Event pressed:', eventId);
  }, []);

  const handleShareEvent = useCallback((eventId: string) => {
    console.log('Share event:', eventId);
  }, []);

  const handleFavoriteToggle = useCallback((eventId: string) => {
    console.log('Toggle favorite:', eventId);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.header}>
          <Text style={styles.welcomeText}>Hello {userName}!</Text>
          <Text style={styles.subtitleText}>Are you ready to dance?</Text>
        </View>

        <View style={styles.eventsContainer}>
          {mockEvents.map((event) => (
            <EventCard
              key={event.id}
              event={event}
              onPress={() => handleEventPress(event.id)}
              onShare={() => handleShareEvent(event.id)}
              onFavoriteToggle={() => handleFavoriteToggle(event.id)}
            />
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 24,
    backgroundColor: '#FFFFFF',
  },
  welcomeText: {
    fontSize: 28,
    fontWeight: '600',
    color: '#000000',
    marginBottom: 4,
  },
  subtitleText: {
    fontSize: 16,
    color: '#666666',
    fontWeight: '400',
  },
  eventsContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
});

export default HomeScreen;