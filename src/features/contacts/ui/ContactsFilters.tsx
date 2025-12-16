import { Button, ButtonGroup, Card, Col, FloatingLabel, Form, Row } from 'react-bootstrap';
import type { ContactsFilters, SortOrder, TypeFilter } from '../model/filters';
import { CONTACT_TYPES } from '@/entities/contact/model/types';

export function ContactsFilters({
                                    value,
                                    onChange,
                                }: {
    value: ContactsFilters;
    onChange: (next: ContactsFilters) => void;
}) {
    const setType = (type: TypeFilter) => onChange({ ...value, type });
    const setOrder = (order: SortOrder) => onChange({ ...value, order });

    return (
        <Card className="border-0 shadow-sm">
            <Card.Body>
                <Row className="g-2 align-items-center">
                    <Col xs={12} md={7}>
                        <FloatingLabel controlId="filterType" label="Тип контакта">
                            <Form.Select value={value.type} onChange={(e) => setType(e.target.value as TypeFilter)}>
                                <option value="all">Все</option>
                                {CONTACT_TYPES.map((t) => (
                                    <option key={t} value={t}>
                                        {(t)}
                                    </option>
                                ))}
                            </Form.Select>
                        </FloatingLabel>
                    </Col>

                    <Col xs={12} md={5}>
                        <div className="d-flex justify-content-md-end">
                            <ButtonGroup aria-label="Сортировка">
                                <Button
                                    variant={value.order === 'new' ? 'primary' : 'outline-primary'}
                                    onClick={() => setOrder('new')}
                                >
                                    Новые
                                </Button>
                                <Button
                                    variant={value.order === 'old' ? 'primary' : 'outline-primary'}
                                    onClick={() => setOrder('old')}
                                >
                                    Старые
                                </Button>
                            </ButtonGroup>
                        </div>
                    </Col>
                </Row>
            </Card.Body>
        </Card>
    );
}
