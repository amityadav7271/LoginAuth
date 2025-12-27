import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  endDate?: string;
  time?: string;
  price?: string;
  location: string;
  category?: string;
  type?: string;
  additionalTypes?: string[];
  image?: string;
}

interface FavoritesState {
  favoriteEvents: Event[];
}

const initialState: FavoritesState = {
  favoriteEvents: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    addToFavorites: (state, action: PayloadAction<Event>) => {
      const exists = state.favoriteEvents.find(event => event.id === action.payload.id);
      if (!exists) {
        state.favoriteEvents.push(action.payload);
      }
    },
    removeFromFavorites: (state, action: PayloadAction<string>) => {
      state.favoriteEvents = state.favoriteEvents.filter(
        event => event.id !== action.payload
      );
    },
    toggleFavorite: (state, action: PayloadAction<Event>) => {
      const existingIndex = state.favoriteEvents.findIndex(
        event => event.id === action.payload.id
      );
      
      if (existingIndex >= 0) {
        state.favoriteEvents.splice(existingIndex, 1);
      } else {
        state.favoriteEvents.push(action.payload);
      }
    },
  },
});

export const { addToFavorites, removeFromFavorites, toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;