import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { Contact, ContactType } from '@/entities/contact/model/types';

type ContactsState = {
    contactList: Contact[];
};

const initialState: ContactsState = { contactList: [] };

type CreateContactPayload = { type: ContactType; value: string; description: string };
type UpdateContactPayload = { id: string; type: ContactType; value: string; description: string };

export const contactsSlice = createSlice({
    name: 'contacts',
    initialState,
    reducers: {
        addContact(state, action: PayloadAction<CreateContactPayload>) {
            state.contactList.unshift({
                id: crypto.randomUUID(),
                createdAt: Date.now(),
                ...action.payload,
            });
        },
        updateContact(state, action: PayloadAction<UpdateContactPayload>) {
            const idx = state.contactList.findIndex(c => c.id === action.payload.id);
            if (idx >= 0) state.contactList[idx] = { ...state.contactList[idx], ...action.payload };
        },
        deleteContact(state, action: PayloadAction<{ id: string }>) {
            state.contactList = state.contactList.filter(c => c.id !== action.payload.id);
        },
    },
});

export const { addContact, updateContact, deleteContact } = contactsSlice.actions;
export const contactsReducer = contactsSlice.reducer;
