import { useState } from 'react';
import { Radio, RadioGroup } from '@/components/base/radio/radio';
import { t } from '../../i18n';
import { FormModal, mountModal, type FormModalResult } from '../components/form-modal';

type Apply = (value: number, progress: (done: number, skipped: number) => void) => Promise<void>;

function RatingDialog({ count, apply, close }: { count: number; apply: Apply; close(result: FormModalResult<void>): void }) {
  const [picked, setPicked] = useState<string | null>(null);
  const [saved, setSaved] = useState({ done: 0, skipped: 0 });
  const { done, skipped } = saved;
  return <FormModal<void> title={t('shell:bulkRating.title')} description={t('shell:bulkRating.description',{count})}
    confirmLabel={t('shell:bulkRating.apply')} confirmDisabled={picked === null} surfaceData={{ 'data-bulk-rating': '' }}
    onConfirm={() => {
      if (picked === null) throw new Error(t('shell:bulkRating.choose'));
      return apply(Number(picked), (done, skipped) => setSaved({ done, skipped }));
    }} onClose={close}>
    <RadioGroup aria-label={t('shell:bulkRating.legend')} value={picked} onChange={setPicked} isDisabled={done > 0} orientation="horizontal">
      <div className="flex flex-wrap gap-x-5 gap-y-3">
        {[1,2,3,4,5,0].map(star => <Radio key={star} value={String(star*20)}>{star ? t('shell:bulkRating.stars',{count:star}) : t('shell:bulkRating.clear')}</Radio>)}
      </div>
    </RadioGroup>
    <progress value={done+skipped} max={count} aria-label={t('shell:bulkRating.progressLabel')} />
    <p role="status">{t('shell:bulkRating.progress',{done,total:count})} {skipped ? t('shell:bulkRating.skipped',{count:skipped}) : ''}</p>
  </FormModal>;
}
export function openBatchRatingDialog(count: number, apply: Apply) {
  return mountModal<FormModalResult<void>>(close => <RatingDialog count={count} apply={apply} close={close} />);
}
