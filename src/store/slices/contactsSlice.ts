import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Contact } from '../../types';

interface ContactsState {
  items: Contact[];
  loading: boolean;
  selectedContact: Contact | null;
}

const initialState: ContactsState = {
  items: [],
  loading: false,
  selectedContact: null,
};

const contactsSlice = createSlice({
  name: 'contacts',
  initialState,
  reducers: {
    setContacts: (state, action: PayloadAction<Contact[]>) => {
      state.items = action.payload;
    },
    addContact: (state, action: PayloadAction<Contact>) => {
      state.items.unshift(action.payload);
    },
    updateContact: (state, action: PayloadAction<Contact>) => {
      const index = state.items.findIndex(c => c.id === action.payload.id);
      if (index !== -1) {
        state.items[index] = action.payload;
      }
    },
    deleteContact: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(c => c.id !== action.payload);
    },
    setSelectedContact: (state, action: PayloadAction<Contact | null>) => {
      state.selectedContact = action.payload;
    },
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.loading = action.payload;
    },
  },
});

export const { setContacts, addContact, updateContact, deleteContact, setSelectedContact, setLoading } = contactsSlice.actions;
export default contactsSlice.reducer;
