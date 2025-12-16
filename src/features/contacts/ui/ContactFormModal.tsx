// src/features/contacts/ui/ContactFormModal.tsx
import { useEffect, useMemo, useState } from 'react';
import { Alert, Button, Form, Modal, Stack } from 'react-bootstrap';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { CONTACT_TYPES, type Contact, type ContactType } from '@/entities/contact/model/types';
import {
    formatRuPhone,
    isRuPhoneValid,
    normalizeTelegram,
    isTelegramValid,
    isEmailValid,
} from '@/entities/contact/model/valueFormat';

type FormValues = {
    type: ContactType;
    value: string;
    description: string;
};

export function ContactFormModal({
                                     show,
                                     onHide,
                                     initial,
                                     onSubmitValid,
                                 }: {
    show: boolean;
    onHide: () => void;
    initial: Contact | null;
    onSubmitValid: (values: FormValues) => void;
}) {
    const [showSuccess, setShowSuccess] = useState(false);

    const defaultValues = useMemo<FormValues>(() => {
        if (!initial) return {type: 'Телефон', value: '', description: ''};

        const value =
            initial.type === 'Телефон'
                ? formatRuPhone(initial.value)
                : initial.type === 'Telegram'
                    ? normalizeTelegram(initial.value)
                    : initial.value;

        return {type: initial.type, value, description: initial.description ?? ''};
    }, [initial]);

    const {
        register,
        control,
        handleSubmit,
        reset,
        setValue,
        getValues,
        formState: {errors, isSubmitting},
    } = useForm<FormValues>({defaultValues});

    const selectedType = useWatch({control, name: 'type'});

    useEffect(() => {
        if (!show) return;

        reset(defaultValues);
        setShowSuccess(false);

        // при открытии ставим дефолтный префикс по типу
        if (defaultValues.type === 'Телефон') {
            const v = (defaultValues.value ?? '').trim();
            setValue('value', v ? formatRuPhone(v) : '+7 ', {shouldDirty: false, shouldValidate: false});
        }
        if (defaultValues.type === 'Telegram') {
            const v = (defaultValues.value ?? '').trim();
            setValue('value', v ? normalizeTelegram(v) : '@', {shouldDirty: false, shouldValidate: false});
        }
    }, [show, reset, defaultValues, setValue]);

    // при смене типа приводим value к нужному формату
    useEffect(() => {
        if (!show) return;

        const current = (getValues('value') ?? '').trim();

        if (selectedType === 'Телефон') {
            setValue('value', current ? formatRuPhone(current) : '+7 ', {shouldValidate: true});
            return;
        }

        if (selectedType === 'Telegram') {
            // если раньше был телефон, то делаем из него собачку, начинаем заново
            const next = current && !current.startsWith('+') ? normalizeTelegram(current) : '@';
            setValue('value', next, {shouldValidate: true});
            return;
        }

        // email: убираем префиксы и даём пустое поле (чтобы не тащить +7/@)
        setValue('value', '', {shouldValidate: true});
    }, [selectedType, setValue, getValues, show]);

    const submit = handleSubmit((values) => {
        onSubmitValid(values);
        setShowSuccess(true);

        window.setTimeout(() => {
            setShowSuccess(false);
            onHide();
        }, 2000);
    });

    return (
        <Modal show={show} onHide={onHide} backdrop="static" centered>
            <Modal.Header closeButton>
                <Modal.Title>{initial ? 'Редактирование контакта' : 'Новый контакт'}</Modal.Title>
            </Modal.Header>

            <Modal.Body>
                <Stack gap={3}>
                    {showSuccess ? <Alert variant="success">Сохранено</Alert> : null}

                    <Form.Group>
                        <Form.Label>Тип *</Form.Label>
                        <Form.Select {...register('type', {required: true})} isInvalid={!!errors.type}>
                            {CONTACT_TYPES.map((t) => (
                                <option key={t} value={t}>
                                    {t}
                                </option>
                            ))}
                        </Form.Select>
                        <Form.Control.Feedback type="invalid">Выбери тип</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>
                            {selectedType === 'Телефон' ? 'Телефон *' : selectedType === 'Telegram' ? 'Telegram *' : 'Email *'}
                        </Form.Label>

                        <Controller
                            name="value"
                            control={control}
                            rules={{
                                validate: (v) => {
                                    const val = (v ?? '').trim();

                                    if (selectedType === 'Телефон') {
                                        return isRuPhoneValid(val) || 'Пожалуйста, введите номер телефона корректного формата';
                                    }
                                    if (selectedType === 'Telegram') {
                                        return isTelegramValid(val) || 'Telegram должен быть вида: @username';
                                    }
                                    return isEmailValid(val) || 'Введите корректный email';
                                },
                            }}
                            render={({field}) => (
                                <Form.Control
                                    type={selectedType === 'Телефон' ? 'tel' : 'text'}
                                    inputMode={selectedType === 'Телефон' ? 'tel' : undefined}
                                    value={field.value ?? ''}
                                    isInvalid={!!errors.value}
                                    placeholder={
                                        selectedType === 'Телефон'
                                            ? '+7 999 123 45 67'
                                            : selectedType === 'Telegram'
                                                ? '@username'
                                                : 'email@example.com'
                                    }
                                    onChange={(e) => {
                                        const raw = e.target.value;

                                        if (selectedType === 'Телефон') {
                                            field.onChange(formatRuPhone(raw));
                                            return;
                                        }
                                        if (selectedType === 'Telegram') {
                                            field.onChange(normalizeTelegram(raw));
                                            return;
                                        }
                                        field.onChange(raw);
                                    }}
                                    onKeyDown={(e) => {
                                        if (e.key !== 'Backspace') return;

                                        const el = e.currentTarget;
                                        const pos = el.selectionStart ?? 0;
                                        const end = el.selectionEnd ?? 0;

                                        if (selectedType === 'Телефон') {
                                            // "+7 " (3 символа) — не даём удалить префикс
                                            if (pos <= 3 && end <= 3) e.preventDefault();
                                        }

                                        if (selectedType === 'Telegram') {
                                            // "@" (1 символ) — не даём удалить префикс
                                            if (pos <= 1 && end <= 1) e.preventDefault();
                                        }
                                    }}
                                    onPaste={(e) => {
                                        // нормализуем вставку под текущий тип
                                        e.preventDefault();
                                        const text = e.clipboardData.getData('text');

                                        if (selectedType === 'Телефон') {
                                            field.onChange(formatRuPhone(text));
                                            return;
                                        }
                                        if (selectedType === 'Telegram') {
                                            field.onChange(normalizeTelegram(text));
                                            return;
                                        }
                                        field.onChange(text);
                                    }}
                                />
                            )}
                        />

                        <Form.Control.Feedback type="invalid">{errors.value?.message}</Form.Control.Feedback>
                    </Form.Group>

                    <Form.Group>
                        <Form.Label>Описание</Form.Label>
                        <Form.Control as="textarea" rows={2} {...register('description')} />
                    </Form.Group>
                </Stack>
            </Modal.Body>

            <Modal.Footer>
                <Button variant="secondary" onClick={onHide} disabled={isSubmitting}>
                    Отмена
                </Button>
                <Button variant="primary" onClick={submit} disabled={isSubmitting}>
                    Сохранить
                </Button>
            </Modal.Footer>
        </Modal>
    );
}
