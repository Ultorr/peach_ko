import { expect, it, vi } from 'vitest';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ComparisonText } from '../../src/react/review/comparison-text';
import { CandidateChoices, GenreTagList, PendingGenres } from '../../src/react/review/candidate-form';
import { previewLines, writtenText, type AutoLandingWrite } from '../../src/react/review/auto-landings';
import { click, fetchMock, mountRoot, sentBody, type } from './render';

const language = vi.hoisted(() => ({ value: 'ko' }));
vi.mock('../../src/i18n', async (importOriginal) => {
  const original = await importOriginal<typeof import('../../src/i18n')>();
  const korean = original.createTranslator('ko');
  return { ...original, get interfaceLanguage() { return language.value; }, t: korean.t.bind(korean) };
});

it('localizes review tags before comparison while preserving source data and candidate selection', async () => {
  // Given: known tags, an unknown tag, and the same words in a title.
  const original = '巨乳、淫语、custom';
  const candidate = { candidate_key: 'source:original', display_value: '巨乳、无码、薄码、custom' };
  const onChange = vi.fn();
  const { host, rerender } = await mountRoot(<ComparisonText value={original} reference="巨乳、custom" field="tags" />);
  // When: the review renders a tag value and its differences in Korean.
  expect(host.textContent).toBe('큰 가슴、음담패설、custom');
  expect([...host.querySelectorAll('mark')].map(mark => mark.textContent).join('')).toContain('음담패설');
  await rerender(<ComparisonText value={original} reference={original} field="title" />);
  expect(host.textContent).toBe(original);
  expect(host.querySelectorAll('mark')).toHaveLength(0);
  await rerender(<CandidateChoices row={{ item_key: 'one', field: 'tags', current_value: original,
    candidates: [candidate] }} fieldName="tags" value="" onChange={onChange} locked={false} />);
  expect(host.textContent).toContain('큰 가슴、무수정、옅은 모자이크、custom');
  await rerender(<CandidateChoices row={{ item_key: 'two', field: 'tags', current_value: original,
    candidates: [candidate, { candidate_key: 'other', display_value: original }] }}
    fieldName="tags" value="" onChange={onChange} locked={false} />);
  await click(host.querySelector('input[type="radio"]'));
  // Then: display translation leaves selection IDs and source text intact.
  expect(onChange).toHaveBeenCalledWith('source:original');
  expect(candidate.display_value).toBe('巨乳、无码、薄码、custom');
});

it('shows Korean genre choices and history while submitting original tag keys or free text', async () => {
  const tags = ['护士', '剧情'];
  const fetcher = fetchMock(200, { ok: true });
  vi.stubGlobal('fetch', fetcher);
  const { host, unmount } = await mountRoot(<QueryClientProvider client={new QueryClient()}>
    <GenreTagList tags={tags} />
    <PendingGenres row={{ item_key: 'genre', candidates: [{ candidate_key: 'source', unmapped_genres: ['sample-genre'] }] }}
      tags={tags} locked={false} toast={vi.fn()} />
  </QueryClientProvider>);
  expect([...host.querySelectorAll('option')].map(option => option.value)).toEqual(['간호사', '스토리']);
  await type(host.querySelector('input'), '간호사');
  await click(host.querySelector('button'));
  expect(sentBody(fetcher)).toEqual({ genre: 'sample-genre', tag: '护士' });
  await type(host.querySelector('input'), '사용자 태그');
  await click(host.querySelector('button'));
  expect(sentBody(fetcher, 1)).toEqual({ genre: 'sample-genre', tag: '사용자 태그' });
  expect(tags).toEqual(['护士', '剧情']);
  const item = { tags, value: '护士、剧情' } as AutoLandingWrite;
  expect(writtenText(item)).toContain('간호사');
  expect(writtenText({ ...item, tags: [], value: '원제 护士' })).toBe('원제 护士');
  expect(previewLines({ items: [], token: '', decisions: 1, restores: [], changed: [],
    tags: [{ asset_id: 1, name: '', code: 'sample', tag: '护士', batch: 'batch' }] })[0]).toContain('간호사');
  await unmount();
});

it('shows Korean evidence with its original, preserves comparisons and selection, and safely falls back', async () => {
  const candidate = { candidate_key: 'source:original', display_value: 'source value', catalog_evidence: {
    title: { display_value: '新人NO.1STYLE 水卜さくらAVデビュー' },
    original_title: { display_value: 'ヒメカノ' },
    director: { display_value: '宝瀬博教' },
    label: { display_value: 'MOODYZ DIVA' },
    runtime: { display_value: '120', display_value_code: 'labels.metadata.evidence.runtime', display_value_params: { minutes: '120' } },
  } };
  const snapshot = JSON.stringify(candidate);
  const onChange = vi.fn();
  const row = { item_key: 'evidence', field: 'title', current_value: '新人NO.1STYLE',
    candidates: [candidate, { candidate_key: 'other', display_value: 'other value' }] };
  const render = () => <CandidateChoices row={row} fieldName="제목" value="" onChange={onChange} locked={false} />;
  const { host, rerender } = await mountRoot(render());
  await click(host.querySelector('button[aria-expanded]'));
  const expected = [
    ['title', '신인 넘버원 스타일 — 미우라 사쿠라 AV 데뷔'],
    ['original_title', '공주 같은 여자친구'], ['director', '호세 히로미치'], ['label', '무디즈 디바'],
  ];
  for (const [field, translated] of expected) {
    const element = host.querySelector(`[data-review-translated-evidence="${field}"]`)!;
    expect(element.querySelector('p[lang="ko"]')?.textContent).toBe(translated);
    expect(element.querySelector('p:last-child')?.textContent).toBe(`원문: ${candidate.catalog_evidence[field as keyof typeof candidate.catalog_evidence].display_value}`);
  }
  expect(host.querySelector('[data-review-translated-evidence="title"] mark')?.textContent).toContain('水卜さくら');
  expect(host.querySelector('dl')?.textContent).toContain('120분');
  await click(host.querySelector('input[type="radio"]'));
  expect(onChange).toHaveBeenCalledWith('source:original');
  expect(JSON.stringify(candidate)).toBe(snapshot);
  try {
    language.value = 'en';
    await rerender(render());
    expect(host.querySelector('[data-review-translated-evidence]')).toBeNull();
    expect(host.querySelector('dl')?.textContent).toContain(candidate.catalog_evidence.title.display_value);
  } finally {
    language.value = 'ko';
  }
  const unknown = { title: { display_value: '未登録の作品名' }, director: { display_value: '__proto__' },
    label: { display_value: 'constructor' } };
  await rerender(<CandidateChoices row={{ ...row, candidates: [{ ...candidate, catalog_evidence: unknown }, row.candidates[1]!] }}
    fieldName="제목" value="" onChange={onChange} locked={false} />);
  expect(host.querySelector('[data-review-translated-evidence]')).toBeNull();
  for (const item of Object.values(unknown)) expect(host.querySelector('dl')?.textContent).toContain(item.display_value);
});
