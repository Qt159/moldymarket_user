import { useState } from 'react'
import { useTranslation } from 'react-i18next'

import { AppraiserPageShell } from '@/features/appraiser/components/AppraiserPageShell'
import { EvidenceDropzone } from '@/features/appraiser/components/EvidenceDropzone'
import { Button } from '@/components/ui/button'

const CHECKS = ['exterior', 'display', 'power', 'connectivity', 'controls', 'accessories']
const RESULTS = ['PASS', 'FAIL', 'NOT_TESTED', 'NOT_APPLICABLE']

function InspectionSection({ number, title, children }) {
  return (
    <section className="space-y-5 rounded-xl border border-border bg-card p-5 sm:p-6">
      <div className="flex items-start gap-3">
        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-foreground text-sm font-semibold text-background">
          {number}
        </span>
        <div>
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
      </div>
      {children}
    </section>
  )
}

function TextField({ label, required = false, multiline = false, placeholder = '' }) {
  const id = `inspection-${label.replace(/[^a-z0-9]+/gi, '-').toLowerCase()}`
  return (
    <label htmlFor={id} className="grid gap-1.5 text-sm font-medium">
      <span>
        {label} {required && <span className="text-destructive">*</span>}
      </span>
      {multiline ? (
        <textarea
          id={id}
          rows={3}
          placeholder={placeholder}
          className="w-full resize-y rounded-lg border border-input bg-background px-3 py-2 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      ) : (
        <input
          id={id}
          placeholder={placeholder}
          className="min-h-11 w-full rounded-lg border border-input bg-background px-3 text-sm font-normal outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      )}
    </label>
  )
}

export function AppraisalInspectionPreviewPage() {
  const { t } = useTranslation()
  const [evidence, setEvidence] = useState([])
  return (
    <AppraiserPageShell
      title={t('appraiser.inspectionPreview.title')}
      description={t('appraiser.inspectionPreview.description')}
    >
      <div className="space-y-5">
        <div
          role="status"
          className="rounded-xl border border-info/30 bg-surface-subtle p-4 text-sm leading-6"
        >
          {t('appraiser.inspectionPreview.previewNotice')}
        </div>

        <InspectionSection number="1" title={t('appraiser.inspectionPreview.productTitle')}>
          <dl className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {['productName', 'brandModel', 'category', 'seller'].map((key) => (
              <div key={key} className="rounded-lg border border-border bg-surface-subtle p-3">
                <dt className="text-xs text-muted-foreground">
                  {t(`appraiser.inspectionPreview.fields.${key}`)}
                </dt>
                <dd className="mt-1 text-sm font-medium">
                  {t('appraiser.inspectionPreview.notLoaded')}
                </dd>
              </div>
            ))}
          </dl>
          <div className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
            {t('appraiser.inspectionPreview.imagesNotLoaded')}
          </div>
        </InspectionSection>

        <InspectionSection number="2" title={t('appraiser.inspectionPreview.physicalTitle')}>
          <label className="grid max-w-md gap-1.5 text-sm font-medium">
            <span>
              {t('appraiser.inspectionPreview.overallCondition')}{' '}
              <span className="text-destructive">*</span>
            </span>
            <select
              defaultValue=""
              className="min-h-11 rounded-lg border border-input bg-background px-3"
            >
              <option value="" disabled>
                {t('appraiser.inspectionPreview.selectCondition')}
              </option>
              {['EXCELLENT', 'GOOD', 'FAIR', 'POOR'].map((value) => (
                <option key={value} value={value}>
                  {t(`appraiser.inspectionPreview.conditions.${value}`)}
                </option>
              ))}
            </select>
          </label>
          <div className="grid gap-4 md:grid-cols-2">
            <TextField label={t('appraiser.inspectionPreview.physicalFields.exterior')} multiline />
            <TextField label={t('appraiser.inspectionPreview.physicalFields.damage')} multiline />
            <TextField label={t('appraiser.inspectionPreview.physicalFields.wear')} multiline />
            <TextField label={t('appraiser.inspectionPreview.physicalFields.missing')} multiline />
          </div>
        </InspectionSection>

        <InspectionSection number="3" title={t('appraiser.inspectionPreview.functionalTitle')}>
          <div className="space-y-3">
            {CHECKS.map((item) => (
              <div
                key={item}
                className="grid gap-3 rounded-lg border border-border p-3 md:grid-cols-[1fr_1.2fr]"
              >
                <div className="space-y-2">
                  <p className="text-sm font-semibold">
                    {t(`appraiser.inspectionPreview.checks.${item}`)}
                  </p>
                  <div className="flex flex-wrap gap-1.5">
                    {RESULTS.map((result) => (
                      <button
                        key={result}
                        type="button"
                        aria-pressed="false"
                        className="rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground hover:text-foreground"
                      >
                        {t(`appraiser.inspectionPreview.results.${result}`)}
                      </button>
                    ))}
                  </div>
                </div>
                <TextField label={t('appraiser.inspectionPreview.observation')} />
              </div>
            ))}
          </div>
          <EvidenceDropzone items={evidence} onChange={setEvidence} />
        </InspectionSection>

        <InspectionSection number="4" title={t('appraiser.inspectionPreview.accessoriesTitle')}>
          <div className="grid gap-4 md:grid-cols-2">
            <TextField label={t('appraiser.inspectionPreview.availableAccessories')} multiline />
            <TextField label={t('appraiser.inspectionPreview.missingAccessories')} multiline />
          </div>
          <TextField label={t('appraiser.inspectionPreview.accessoryNotes')} multiline />
        </InspectionSection>

        <InspectionSection number="5" title={t('appraiser.inspectionPreview.valuationTitle')}>
          <div className="grid gap-4 md:grid-cols-2">
            <TextField label={t('appraiser.inspectionPreview.marketValue')} required />
            <TextField
              label={t('appraiser.inspectionPreview.valuationFactors')}
              multiline
              required
            />
          </div>
          <TextField label={t('appraiser.inspectionPreview.valuationRemarks')} multiline />
        </InspectionSection>

        <InspectionSection number="6" title={t('appraiser.inspectionPreview.finalTitle')}>
          <TextField
            label={t('appraiser.inspectionPreview.overallAssessment')}
            multiline
            required
          />
          <div className="grid gap-4 md:grid-cols-2">
            <TextField label={t('appraiser.inspectionPreview.recommendations')} multiline />
            <TextField label={t('appraiser.inspectionPreview.additionalRemarks')} multiline />
          </div>
          <div className="flex flex-wrap justify-end gap-2 border-t border-border pt-4">
            <Button type="button" variant="outline" disabled>
              {t('appraiser.inspectionPreview.previewReport')}
            </Button>
            <Button type="button" disabled>
              {t('appraiser.inspectionPreview.submitReport')}
            </Button>
          </div>
        </InspectionSection>
        <Button type="button" variant="outline" disabled>
          {t('appraiser.inspectionPreview.draftButton')}
        </Button>
      </div>
    </AppraiserPageShell>
  )
}
