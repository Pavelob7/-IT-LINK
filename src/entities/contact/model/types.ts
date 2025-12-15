// src/entities/contact/model/types.ts
export type ContactType = 'phone' | 'email' | 'telegram';

export type Contact = {
    id: string;         // guid
    type: ContactType;
    value: string;      // контакт
    description: string;
    createdAt: number;  // чтобы честно сортировать "новые/старые"
};
