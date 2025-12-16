import {
  formatRuPhone,
  isRuPhoneValid,
  normalizeTelegram,
  isTelegramValid,
  isEmailValid,
} from '@/entities/contact/model/valueFormat';

describe('valueFormat', () => {
  describe('formatRuPhone', () => {
    it('нормализует телефон с русским форматом и лишними символами', () => {
      expect(formatRuPhone('+7 (999) 123-45-67')).toBe('+7 999 123 45 67');
      expect(formatRuPhone('8 999 123 45 67')).toBe('+7 999 123 45 67');
      expect(formatRuPhone('9991234567')).toBe('+7 999 123 45 67');
    });

    it('обрезает лишние цифры после 11 символов', () => {
      expect(formatRuPhone('89991234567890')).toBe('+7 999 123 45 67');
    });
  });

  describe('isRuPhoneValid', () => {
    it('true для корректного номера с кодом 7', () => {
      expect(isRuPhoneValid('+7 999 123 45 67')).toBe(true);
      expect(isRuPhoneValid('79991234567')).toBe(true);
    });

    it('false для некорректного номера или кода страны', () => {
      expect(isRuPhoneValid('+7 999 123 45')).toBe(false);
      expect(isRuPhoneValid('1234567890')).toBe(false);
      expect(isRuPhoneValid('89991234567')).toBe(false);
    });
  });

  describe('normalizeTelegram', () => {
    it('оставляет только допустимые символы и одну собачку в начале', () => {
      expect(normalizeTelegram('@user')).toBe('@user');
      expect(normalizeTelegram('user')).toBe('@user');
      expect(normalizeTelegram('@@user!!')).toBe('@user');
      expect(normalizeTelegram('@us er_123')).toBe('@user_123');
    });
  });

  describe('isTelegramValid', () => {
    it('true для корректных username', () => {
      expect(isTelegramValid('@user')).toBe(true);
      expect(isTelegramValid('@user_123')).toBe(true);
    });

    it('false для слишком коротких или некорректных username', () => {
      expect(isTelegramValid('@us')).toBe(false);
      expect(isTelegramValid('user')).toBe(false);
      expect(isTelegramValid('@user!')).toBe(false);
    });
  });

  describe('isEmailValid', () => {
    it('true для корректного email', () => {
      expect(isEmailValid('test@example.com')).toBe(true);
    });

    it('false для некорректного email', () => {
      expect(isEmailValid('testexample.com')).toBe(false);
      expect(isEmailValid('test@')).toBe(false);
    });
  });
});


