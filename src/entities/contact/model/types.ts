// src/entities/contact/model/types.ts
export type ContactType = 'Телефон' | 'Почта' | 'Telegram';
export const CONTACT_TYPES: ContactType[] = ['Телефон', 'Почта', 'Telegram'];

export type Contact = {
    id: string;         // guid
    type: ContactType;
    value: string;      // контакт
    description: string;
    createdAt: number;  // дата создания для сортировки
};
