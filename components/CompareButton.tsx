'use client';

import { parseIds, readRaw, showToast, useCompareRaw, writeIds } from '@/lib/compare';

export default function CompareButton({ id }: { id: string }) {
  const added = parseIds(useCompareRaw()).includes(id);
  return (
    <button
      className={`button${added ? ' is-added' : ''}`}
      type="button"
      aria-pressed={added}
      onClick={() => {
        const ids = parseIds(readRaw());
        const next = ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id];
        writeIds(next);
        showToast(next.includes(id) ? 'School added to comparison.' : 'School removed from comparison.');
      }}
    >
      {added ? 'Added to compare' : 'Add to compare'}
    </button>
  );
}
