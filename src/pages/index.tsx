// src/pages/index.tsx
import { useMemo, useState } from 'react';
import { Container, Button, Stack } from 'react-bootstrap';
import { useDispatch, useSelector } from 'react-redux';
import type { AppDispatch, RootState } from '@/core/store/store';
import { PlusLg } from 'react-bootstrap-icons';
import { deleteContact } from '@/features/contacts/contactsSlice';
import { ContactsFilters as FiltersUi } from '@/features/contacts/ui/ContactsFilters';
import { ContactsGroupedList } from '@/features/contacts/ui/ContactsGroupedList';
import { selectGroupedContacts } from '@/entities/contact/model/selectors';
import type { ContactsFilters } from '@/features/contacts/model/filters';
import type { Contact } from '@/entities/contact/model/types';
import { addContact, updateContact } from '@/features/contacts/contactsSlice';
import { ContactFormModal } from '@/features/contacts/ui/ContactFormModal';

export default function IndexPage() {
    const dispatch = useDispatch<AppDispatch>();

    const [filters, setFilters] = useState<ContactsFilters>({ type: 'all', order: 'new' });
    const [editing, setEditing] = useState<Contact | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    const grouped = useSelector((s: RootState) => selectGroupedContacts(s, filters));
    const groupedMemo = useMemo(() => grouped, [grouped]);


    return (
        <Container className="py-4">
            <Stack direction="horizontal" className="mb-3" gap={2}>
                <h1 className="h4 m-0 me-auto">Контакты</h1>
                <Button onClick={() => { setEditing(null); setIsOpen(true); }}>
                    <PlusLg className="me-2" /> Добавить
                </Button>
            </Stack>

            <FiltersUi value={filters} onChange={setFilters} />

            <ContactsGroupedList
                grouped={groupedMemo}
                onEdit={(c) => { setEditing(c); setIsOpen(true); }}
                onDelete={(id) => dispatch(deleteContact({ id }))}
            />

            <ContactFormModal
                show={isOpen}
                onHide={() => setIsOpen(false)}
                initial={editing}
                onSubmitValid={(values) => {
                    if (editing) {
                        dispatch(updateContact({ id: editing.id, ...values }));
                    } else {
                        dispatch(addContact(values));
                    }
                }}
            />
        </Container>
    );
}
