import { useMemo } from 'react';
import { diffChars } from 'diff';
import { tagLabel } from '../../core/tags';

// i18n-exempt: The persisted tag separator is part of the data format.
const displayTags = (value: string) => value.split('、').map(tagLabel).join('、');

/** ponytail: 标签复用现有译名后比较；其它字段保留原文，显示不改写候选和提交值。 */
export function ComparisonText({ value, reference = '', field }: {
  readonly value: string; readonly reference?: string; readonly field?: string;
}) {
  const shown = field === 'tags' ? displayTags(value) : value;
  const compared = field === 'tags' ? displayTags(reference) : reference;
  const parts = useMemo(() => compared
    ? diffChars(compared, shown).filter(part => !part.removed)
    : [{ value: shown, added: false }], [shown, compared]);
  return <>{parts.map((part, index) => part.added
    ? <mark key={index} data-review-difference=""
        className="rounded-sm bg-status-yellow-background text-status-yellow-text">{part.value}</mark>
    : <span key={index}>{part.value}</span>)}</>;
}
