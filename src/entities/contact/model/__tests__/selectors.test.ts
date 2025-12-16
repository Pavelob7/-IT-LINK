import { selectContactList, selectGroupedContacts } from '@/entities/contact/model/selectors';
import type { RootState } from '@/core/store/store';
import type { Contact } from '@/entities/contact/model/types';
import type { ContactsFilters } from '@/features/contacts/model/filters';

function makeState(contacts: Contact[]): RootState {
  return {
    // @ts-expect-error — для тестов создаём минимальное подмножество стора
    contacts: {
      contactList: contacts,
    },
  };
}

describe('contact selectors', () => {
  it('selectContactList возвращает список контактов из стора', () => {
    const state = makeState([
      { id: '1', type: 'Телефон', value: '+7 999 123 45 67', description: '', createdAt: 1 },
    ]);

    expect(selectContactList(state)).toHaveLength(1);
    expect(selectContactList(state)[0].id).toBe('1');
  });

  it('selectGroupedContacts фильтрует по типу и сортирует по дате (new)', () => {
    const contacts: Contact[] = [
      { id: '1', type: 'Телефон', value: '1', description: '', createdAt: 1 },
      { id: '2', type: 'Почта', value: '2', description: '', createdAt: 2 },
      { id: '3', type: 'Телефон', value: '3', description: '', createdAt: 3 },
    ];

    const state = makeState(contacts);

    const filters: ContactsFilters = { type: 'Телефон', order: 'new' };
    const grouped = selectGroupedContacts(state, filters);

    expect(Object.keys(grouped)).toEqual(['Телефон']);
    expect(grouped['Телефон'].map((c) => c.id)).toEqual(['3', '1']);
  });

  it('selectGroupedContacts сортирует по дате (old)', () => {
    const contacts: Contact[] = [
      { id: '1', type: 'Телефон', value: '1', description: '', createdAt: 1 },
      { id: '2', type: 'Телефон', value: '2', description: '', createdAt: 2 },
    ];

    const state = makeState(contacts);
    const filters: ContactsFilters = { type: 'Телефон', order: 'old' };

    const grouped = selectGroupedContacts(state, filters);

    expect(grouped['Телефон'].map((c) => c.id)).toEqual(['1', '2']);
  });

  it('selectGroupedContacts возвращает все типы при filters.type = "all"', () => {
    const contacts: Contact[] = [
      { id: '1', type: 'Телефон', value: '1', description: '', createdAt: 1 },
      { id: '2', type: 'Почта', value: '2', description: '', createdAt: 2 },
    ];

    const state = makeState(contacts);
    const filters: ContactsFilters = { type: 'all', order: 'new' };

    const grouped = selectGroupedContacts(state, filters);

    expect(Object.keys(grouped).sort()).toEqual(['Телефон', 'Почта'].sort());
  });
});


