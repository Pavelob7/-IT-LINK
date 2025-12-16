// src/features/contacts/model/filters.ts
import type { ContactType } from '@/entities/contact/model/types';

export type SortOrder = 'new' | 'old';
export type TypeFilter = ContactType | 'all';

export type ContactsFilters = {
    type: TypeFilter;
    order: SortOrder;
};
