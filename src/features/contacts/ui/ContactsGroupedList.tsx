import { Badge, Button, Card, ListGroup, Stack } from 'react-bootstrap';
import type { Contact, ContactType } from '@/entities/contact/model/types';
import { EnvelopeAt, Phone, Telegram, PencilSquare, Trash } from 'react-bootstrap-icons';

function iconForType(type: ContactType) {
    if (type === 'Телефон') return <Phone className="me-2" />;
    if (type === 'Почта') return <EnvelopeAt className="me-2" />;
    return <Telegram className="me-2" />;
}

function titleForType(type: ContactType) {
    if (type === 'Телефон') return 'Телефоны';
    if (type === 'Почта') return 'Почты';
    return 'Telegram';
}

export function ContactsGroupedList({
                                        grouped,
                                        onEdit,
                                        onDelete,
                                    }: {
    grouped: Partial<Record<ContactType, Contact[]>>;
    onEdit: (c: Contact) => void;
    onDelete: (id: string) => void;
}) {
    const types = (Object.keys(grouped) as ContactType[])
        .filter((t) => (grouped[t]?.length ?? 0) > 0);

    if (types.length === 0) {
        return (
            <Card className="border-0 shadow-sm mt-3">
                <Card.Body className="py-5 text-center">
                    <img
                        src="/images/sad-cat.png"
                        alt="Грустный котик"
                        className="img-fluid mx-auto d-block mb-3"
                        style={{ maxWidth: 220 }}
                    />
                    <div className="h3 mb-2">Контактов пока нет</div>
                    <div className="text-muted">
                        Нажми «Добавить», чтобы создать первый контакт.
                    </div>
                </Card.Body>
            </Card>
        );
    }
    return (
        <Stack gap={3} className="mt-3">
            {types.map((type) => {
                const items = grouped[type] ?? [];

                return (
                    <Card key={type} className="border-0 shadow-sm">
                        <Card.Header className="bg-white">
                            <div className="d-flex align-items-center">
                                <div className="me-auto d-flex align-items-center">
                                    {iconForType(type)}
                                    <span className="fw-semibold">{titleForType(type)}</span>
                                </div>
                                <Badge bg="secondary" pill>
                                    {items.length}
                                </Badge>
                            </div>
                        </Card.Header>

                        <ListGroup variant="flush">
                            {items.map((c) => (
                                <ListGroup.Item key={c.id} className="py-3">
                                    <div className="d-flex align-items-start gap-3">
                                        <div className="flex-grow-1">
                                            <div className="fw-semibold">{c.value}</div>
                                            {c.description ? (
                                                <div className="text-muted small">{c.description}</div>
                                            ) : null}
                                        </div>

                                        <div className="d-flex gap-2">
                                            <Button
                                                variant="outline-primary"
                                                size="sm"
                                                onClick={() => onEdit(c)}
                                                title="Редактировать"
                                            >
                                                <PencilSquare />
                                            </Button>

                                            <Button
                                                variant="outline-danger"
                                                size="sm"
                                                onClick={() => onDelete(c.id)}
                                                title="Удалить"
                                            >
                                                <Trash />
                                            </Button>
                                        </div>
                                    </div>
                                </ListGroup.Item>
                            ))}
                        </ListGroup>
                    </Card>
                );
            })}
        </Stack>
    );
}
