import { afterEach, describe, expect, it, vi } from 'vitest';

describe('localized tag labels', () => {
  afterEach(() => { vi.doUnmock('../src/i18n'); vi.resetModules() });

  it('translates known tags only in Korean and leaves unknown tags intact', async () => {
    vi.doMock('../src/i18n', () => ({ interfaceLanguage: 'ko' }));
    const { tagLabel } = await import('../src/core/tags');
    expect(tagLabel('眼镜')).toBe('안경 여성');
    expect(tagLabel('custom tag')).toBe('custom tag');
    vi.resetModules();
    vi.doMock('../src/i18n', () => ({ interfaceLanguage: 'en' }));
    const english = await import('../src/core/tags');
    expect(english.tagLabel('眼镜')).toBe('眼镜');
  });
});
