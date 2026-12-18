import { afterEach, expect, it, vi } from 'vitest';

afterEach(() => { vi.doUnmock('../src/i18n'); vi.resetModules() });

it('shows storage source names in Korean when the interface language is Korean', async () => {
  const labels: Record<string, string> = {
    'settings:mediaSourceNames.local': '로컬 디스크',
    'settings:mediaSourceNames.guangya': 'Guangya 클라우드',
    'settings:mediaSourceNames.mounted': '기타 연결된 클라우드 드라이브',
  };
  vi.doMock('../src/i18n', () => ({ interfaceLanguage: 'ko', t: (key: string) => labels[key] }));
  const { MEDIA_SOURCE_OPTIONS } = await import('../src/core/media-sources');
  expect(Object.fromEntries(MEDIA_SOURCE_OPTIONS).local).toBe('로컬 디스크');
  expect(Object.fromEntries(MEDIA_SOURCE_OPTIONS).mounted).toBe('기타 연결된 클라우드 드라이브');
});
