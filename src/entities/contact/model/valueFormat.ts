// src/entities/contact/model/valueFormat.ts

const RU_PHONE_TOTAL_DIGITS = 11;

export function formatRuPhone(raw: string): string {
    let digits = raw.replace(/\D/g, '');

    if (digits.startsWith('8')) digits = '7' + digits.slice(1);
    if (!digits.startsWith('7')) digits = '7' + digits;

    digits = digits.slice(0, RU_PHONE_TOTAL_DIGITS);

    const rest = digits.slice(1);

    const p1 = rest.slice(0, 3);
    const p2 = rest.slice(3, 6);
    const p3 = rest.slice(6, 8);
    const p4 = rest.slice(8, 10);

    const chunks = [p1, p2, p3, p4].filter(Boolean);
    return `+7 ${chunks.join(' ')}`.trim();
}

export function isRuPhoneValid(v: string): boolean {
    const digits = v.replace(/\D/g, '');
    return digits.length === RU_PHONE_TOTAL_DIGITS && digits.startsWith('7');
}

export function normalizeTelegram(raw: string): string {
    // оставляем только латиницу/цифры/_ и гарантируем собачку
    const cleaned = raw.replace(/[^A-Za-z0-9_@]/g, '');
    const withoutAt = cleaned.replace(/@/g, ''); // убираем все собачки внутри
    return '@' + withoutAt;
}

export function isTelegramValid(v: string): boolean {
    // начинается с собачки и дальше минимум 3 допустимых символа
    return /^@[A-Za-z0-9_]{3,}$/.test(v);
}

export function isEmailValid(v: string): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}


