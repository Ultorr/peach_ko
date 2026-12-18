import { describe, expect, it } from 'vitest';
import { createTranslator, resolveInterfaceLanguage } from '../src/i18n';

describe('Korean interface', () => {
  const ko = createTranslator('ko');
  it('recognizes Korean browser preferences and preserves explicit choices', () => {
    expect(resolveInterfaceLanguage('auto', 'en', ['ko-KR'])).toBe('ko');
    expect(resolveInterfaceLanguage('ko', 'zh-CN', ['en'])).toBe('ko');
    expect(resolveInterfaceLanguage('en', 'ko', ['ko-KR'])).toBe('en');
  });
  it('separates access tokens, API keys, and usage units', () => {
    expect(ko.t('settings:accessToken.title')).toBe('접속 토큰');
    expect(ko.t('shell:login.accessToken')).toBe('접속 토큰');
    expect(ko.t('settings:aiLibrary.apiKeyLabel')).toBe('API 키');
    expect(ko.t('settings:aiLibrary.tokenMetric')).toBe('토큰');
  });
  it('formats list counts and task runs', () => {
    expect(ko.t('catalog:catalogFilter.readout', {count:1234,shown:10})).toBe('전체 1,234개 중 10개 표시');
    expect(ko.t('manage:taskCenter.footerPageUnit')).toBe('회');
    expect(ko.t('shell:notifications.unread', {count:2})).toBe('알림 · 읽지 않음 2건');
  });
  it('shows import history and preview settings in the correct context', () => {
    expect(ko.t('settings:pushDiscovery.ingestedCount', {count:1})).toBe('파일 1개를 가져왔습니다.');
    expect(ko.t('settings:notificationCenter.ingestRecords')).toContain('가져오기');
    expect(ko.t('settings:storageCharts.diskSummary', {total:'2TB',systemDrive:'',share:'10%',free:'1TB'})).toBe('전체 용량 2TB · Peach 사용 비율 10% · 남은 공간 1TB');
  });
});
