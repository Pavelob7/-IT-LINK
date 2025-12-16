// src/pages/404.tsx
import Link from 'next/link';
import { Button, Card, Container } from 'react-bootstrap';

export default function NotFoundPage() {
    return (
        <Container
            className="d-flex align-items-center justify-content-center"
            style={{ minHeight: '100vh' }}
        >
            <Card className="border-0 shadow-sm text-center p-3" style={{ maxWidth: 480 }}>
                <Card.Body>
                    <img
                        src="/images/sad-cat.png"
                        alt="Грустный котик"
                        className="img-fluid mx-auto d-block mb-3"
                        style={{ maxWidth: 260 }}
                    />

                    <h1 className="h3 mb-2">Ой, а что это мы тут ищем?</h1>
                    <p className="text-muted mb-4">
                        Тут ничего нет. Кажется, ты забрёл на несуществующую страницу.
                    </p>

                    <Link href="/" passHref legacyBehavior>
                        <Button as="a" variant="primary">
                            Вернуться на главную
                        </Button>
                    </Link>
                </Card.Body>
            </Card>
        </Container>
    );
}
