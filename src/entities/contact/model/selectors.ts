// src/entities/contact/model/selectors.ts
import type { RootState } from '@/core/store/store';
import type { Contact, ContactType } from './types';
import type { ContactsFilters } from '@/features/contacts/model/filters';

export const selectContactList = (s: RootState) => s.contacts.contactList;

export type GroupedContacts = Record<ContactType, Contact[]>;

export function selectGroupedContacts(state: RootState, filters: ContactsFilters): GroupedContacts {
    const list = selectContactList(state);

    const filtered = filters.type === 'all' ? list : list.filter(c => c.type === filters.type);

    const sorted = [...filtered].sort((a, b) => {
        return filters.order === 'new' ? b.createdAt - a.createdAt : a.createdAt - b.createdAt;
    });

    return sorted.reduce((acc, c) => {
        (acc[c.type] ??= []).push(c);
        return acc;
    }, {} as GroupedContacts);
}
