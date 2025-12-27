import React from 'react';
import {View, Text, StyleSheet, ScrollView} from 'react-native';
import {
  Icon,
  SearchIcon,
  EventsIcon,
  FavoritesIcon,
  ProfileIcon,
  ShareIcon,
  HeartIcon,
  LocationIcon,
  CalendarIcon,
  ClockIcon,
  EuroIcon,
  ArrowRightIcon,
  BackIcon,
} from './index';

const IconExamples: React.FC = () => {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Icon Examples</Text>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tab Bar Icons</Text>
        <View style={styles.iconRow}>
          <View style={styles.iconItem}>
            <SearchIcon focused={true} color="#007AFF" />
            <Text style={styles.iconLabel}>Search</Text>
          </View>
          <View style={styles.iconItem}>
            <EventsIcon focused={false} color="#666" />
            <Text style={styles.iconLabel}>Events</Text>
          </View>
          <View style={styles.iconItem}>
            <FavoritesIcon focused={true} color="#FF6B6B" />
            <Text style={styles.iconLabel}>Favorites</Text>
          </View>
          <View style={styles.iconItem}>
            <ProfileIcon focused={false} color="#666" />
            <Text style={styles.iconLabel}>Profile</Text>
          </View>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Event Card Icons</Text>
        <View style={styles.iconRow}>
          <View style={styles.iconItem}>
            <ShareIcon />
            <Text style={styles.iconLabel}>Share</Text>
          </View>
          <View style={styles.iconItem}>
            <HeartIcon filled={true} />
            <Text style={styles.iconLabel}>Heart Filled</Text>
          </View>
          <View style={styles.iconItem}>
            <HeartIcon filled={false} />
            <Text style={styles.iconLabel}>Heart Empty</Text>
          </View>
          <View style={styles.iconItem}>
            <LocationIcon />
            <Text style={styles.iconLabel}>Location</Text>
          </View>
        </View>
        <View style={styles.iconRow}>
          <View style={styles.iconItem}>
            <CalendarIcon />
            <Text style={styles.iconLabel}>Calendar</Text>
          </View>
          <View style={styles.iconItem}>
            <ClockIcon />
            <Text style={styles.iconLabel}>Clock</Text>
          </View>
          <View style={styles.iconItem}>
            <EuroIcon />
            <Text style={styles.iconLabel}>Euro</Text>
          </View>
          <View style={styles.iconItem}>
            <ArrowRightIcon />
            <Text style={styles.iconLabel}>Arrow Right</Text>
          </View>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Navigation Icons</Text>
        <View style={styles.iconRow}>
          <View style={styles.iconItem}>
            <BackIcon />
            <Text style={styles.iconLabel}>Back</Text>
          </View>
        </View>
      </View>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Custom Icon Usage</Text>
        <View style={styles.iconRow}>
          <View style={styles.iconItem}>
            <Icon type="MaterialIcons" name="dance" size={30} color="#FF6B6B" />
            <Text style={styles.iconLabel}>Dance</Text>
          </View>
          <View style={styles.iconItem}>
            <Icon type="MaterialCommunityIcons" name="music" size={30} color="#4CAF50" />
            <Text style={styles.iconLabel}>Music</Text>
          </View>
          <View style={styles.iconItem}>
            <Icon type="Feather" name="users" size={30} color="#2196F3" />
            <Text style={styles.iconLabel}>Users</Text>
          </View>
          <View style={styles.iconItem}>
            <Icon type="MaterialIcons" name="local-bar" size={30} color="#FF9800" />
            <Text style={styles.iconLabel}>Bar</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 15,
    color: '#333',
  },
  iconRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-around',
  },
  iconItem: {
    alignItems: 'center',
    margin: 10,
    minWidth: 60,
  },
  iconLabel: {
    marginTop: 5,
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});

export default IconExamples;