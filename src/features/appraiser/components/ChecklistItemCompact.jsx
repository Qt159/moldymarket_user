import { useTranslation } from 'react-i18next'

import { CHECKLIST_RATINGS } from '@/features/appraiser/utils/conditionChecklist'
import { cn } from '@/lib/utils'

/**
 * Compact, reusable checklist item component with segmented control for ratings.
 * Replaces the old grid-based layout with a more space-efficient design.
 *
 * @param {{
 *   itemKey: string,
 *   current: { rating: string, note: string },
 *   onRatingChange: (rating: string) => void,
 *   onNoteChange: (note: string) => void,
 *   showNoteOnly?: boolean,
 * }} props
 */
export function ChecklistItemCompact({
  itemKey,
  current,
  onRatingChange,
  onNoteChange,
  showNoteOnly = false,
}) {
  const { t } = useTranslation()

  const ratingColors = {
    GOOD: 'text-success',
    FAIR: 'text-info',
    ISSUE: 'text-destructive',
    NA: 'text-muted-foreground',
  }

  const ratingBg = {
    GOOD: 'bg-success/10 border-success/30 hover:bg-success/15',
    FAIR: 'bg-info/10 border-info/30 hover:bg-info/15',
    ISSUE: 'bg-destructive/10 border-destructive/30 hover:bg-destructive/15',
    NA: 'bg-muted/10 border-muted/30 hover:bg-muted/15',
  }

  const itemLabel = t(`appraiser.checklist.items.${itemKey}`)
  const itemAriaLabel = `${itemLabel} · ${t('appraiser.checklist.ratingLabel')}`

  if (showNoteOnly) {
    return (
      <div className="space-y-1.5">
        <label
          className="block text-xs font-medium text-muted-foreground"
          htmlFor={`detail-${itemKey}`}
        >
          {t(`appraiser.checklist.detailLabels.${itemKey}`)}
        </label>
        <textarea
          id={`detail-${itemKey}`}
          value={current.note || ''}
          onChange={(event) => onNoteChange(event.target.value)}
          placeholder={t(`appraiser.checklist.detailPlaceholders.${itemKey}`)}
          maxLength={500}
          rows={2}
          className="w-full rounded-lg border border-input bg-background px-3 py-2 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      </div>
    )
  }

  return (
    <div className="rounded-lg border border-border/60 bg-card/50 p-3 space-y-2 transition-colors hover:border-border/80 hover:bg-card">
      {/* Header: Label and Segmented Ratings */}
      <div className="flex items-start justify-between gap-2">
        <label className="block text-sm font-medium text-foreground leading-tight pt-0.5 flex-shrink min-w-0">
          <span className="line-clamp-2">{itemLabel}</span>
        </label>

        {/* Segmented Control for Ratings */}
        <fieldset
          className="inline-flex flex-shrink-0 gap-1 rounded-md border border-border/50 bg-muted/30 p-0.5"
          aria-label={itemAriaLabel}
        >
          {CHECKLIST_RATINGS.map((ratingKey) => (
            <button
              key={ratingKey}
              type="button"
              onClick={() => onRatingChange(ratingKey)}
              aria-pressed={current.rating === ratingKey}
              className={cn(
                'min-w-10 rounded-sm px-2 py-1 text-xs font-semibold transition-all',
                current.rating === ratingKey
                  ? cn(
                      'ring-1 ring-offset-0 shadow-sm',
                      ratingBg[ratingKey],
                      ratingColors[ratingKey],
                    )
                  : 'text-muted-foreground hover:text-foreground',
              )}
              title={t(`appraiser.checklist.ratings.${ratingKey}`)}
            >
              {t(`appraiser.checklist.ratings.${ratingKey}`).slice(0, 2)}
            </button>
          ))}
        </fieldset>
      </div>

      {/* Optional Note Field - Collapsible */}
      {current.rating === 'ISSUE' ? (
        <div className="mt-2">
          <input
            type="text"
            maxLength={200}
            value={current.note}
            onChange={(event) => onNoteChange(event.target.value)}
            placeholder={t('appraiser.checklist.issuePlaceholder')}
            aria-label={`${itemLabel} - ${t('appraiser.checklist.notePlaceholder')}`}
            className="w-full rounded-md border border-input bg-background px-2.5 py-1.5 text-xs outline-none focus-visible:ring-2 focus-visible:ring-ring"
          />
        </div>
      ) : (
        current.note && (
          <div className="text-xs text-muted-foreground italic truncate">{current.note}</div>
        )
      )}
    </div>
  )
}
