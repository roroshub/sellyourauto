'use client'

import { useState, useCallback } from 'react'
import { vehicleStep1Schema, vehicleStep2Schema } from '@/lib/schemas'
import { formatMileage, getYears } from '@/lib/utils'
import type { VehicleStep1, VehicleStep2 } from '@/lib/schemas'
import type { FormStep, Condition } from '@/types'
import Icon from '@/components/Icon'
import { preparePhotos } from '@/lib/photos'
import makesData from '@/content/makes.json'

const makes = Object.keys(makesData).sort()
const makesMap = makesData as Record<string, string[]>
const conditions: Condition[] = ['Excellent', 'Good', 'Fair', 'Poor']
const years = getYears()

const conditionDesc: Record<Condition, string> = {
  Excellent: 'No visible damage, fully functional',
  Good: 'Minor wear, all systems working',
  Fair: 'Some damage or mechanical issues',
  Poor: 'Major damage or non-running',
}

type Step1Errors = Partial<Record<keyof VehicleStep1, string>>
type Step2Errors = Partial<Record<keyof VehicleStep2, string>>

function Field({ id, label, error, children }: { id: string; label: string; error?: string; children: React.ReactNode }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <p className="err" role="alert">{error}</p>}
    </div>
  )
}

export default function VehicleForm() {
  const [step, setStep] = useState<FormStep>(1)
  const [step1, setStep1] = useState<Partial<VehicleStep1>>({})
  const [step2, setStep2] = useState<Partial<VehicleStep2>>({})
  const [errors1, setErrors1] = useState<Step1Errors>({})
  const [errors2, setErrors2] = useState<Step2Errors>({})
  const [files, setFiles] = useState<File[]>([])
  const [submitting, setSubmitting] = useState(false)
  const [sendError, setSendError] = useState('')
  const [company, setCompany] = useState('')

  const models = step1.make ? makesMap[step1.make] ?? [] : []
  const cls = (err?: string) => `input${err ? ' has-error' : ''}`

  const scrollToForm = () =>
    window.scrollTo({ top: (document.getElementById('appraisal')?.offsetTop ?? 0) - 80, behavior: 'smooth' })

  const handleStep1Submit = () => {
    const result = vehicleStep1Schema.safeParse(step1)
    if (!result.success) {
      const errs: Step1Errors = {}
      result.error.issues.forEach((i) => { errs[i.path[0] as keyof VehicleStep1] = i.message })
      setErrors1(errs)
      return
    }
    setErrors1({})
    setStep(2)
    scrollToForm()
  }

  const handleStep2Submit = async () => {
    const result = vehicleStep2Schema.safeParse(step2)
    if (!result.success) {
      const errs: Step2Errors = {}
      result.error.issues.forEach((i) => { errs[i.path[0] as keyof VehicleStep2] = i.message })
      setErrors2(errs)
      return
    }
    setErrors2({})
    setSendError('')
    setSubmitting(true)
    try {
      const photos = await preparePhotos(files)
      const res = await fetch('/api/lead', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...step1, ...step2, photos, company }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        setSendError(data.error ?? 'We could not send your request. Please try again.')
        return
      }
      setStep(3)
    } catch {
      setSendError('We could not send your request. Check your connection and try again.')
    } finally {
      setSubmitting(false)
    }
  }

  const handleFileChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) setFiles((p) => [...p, ...Array.from(e.target.files!)].slice(0, 10))
  }, [])

  if (step === 3) {
    return (
      <div className="done">
        <span className="done-badge"><Icon name="check" size={40} stroke={2.4} /></span>
        <h3 className="h2" style={{ fontSize: 30 }}>Submission received!</h3>
        <p className="lead" style={{ maxWidth: 380, fontSize: 16 }}>
          Our appraisal team is reviewing your <strong style={{ color: 'var(--color-ink)' }}>{step1.year} {step1.make} {step1.model}</strong>. Expect your guaranteed offer within minutes.
        </p>
        <button type="button" className="link-btn" onClick={() => { setStep(1); setStep1({}); setStep2({}); setFiles([]) }}>
          Submit another vehicle
        </button>
      </div>
    )
  }

  return (
    <div>
      <div className="stepbar">
        <span className={`stepbar-dot${step >= 1 ? ' on' : ''}`}>{step > 1 ? <Icon name="check" size={16} stroke={2.6} /> : 1}</span>
        <span className={`stepbar-label${step === 1 ? ' on' : ''}`}>Vehicle</span>
        <span className={`stepbar-line${step > 1 ? ' on' : ''}`}><i /></span>
        <span className={`stepbar-dot${step >= 2 ? ' on' : ''}`}>2</span>
        <span className={`stepbar-label${step === 2 ? ' on' : ''}`}>Contact</span>
      </div>

      {step === 1 && (
        <div>
          <h3 className="h3" style={{ fontSize: 24, marginBottom: 24 }}>Tell Us About Your Vehicle</h3>

          <div className="grid-2">
            <Field id="f-year" label="Year *" error={errors1.year}>
              <select id="f-year" className={cls(errors1.year)} value={step1.year ?? ''} onChange={(e) => setStep1((p) => ({ ...p, year: e.target.value, model: '' }))}>
                <option value="">Select year</option>
                {years.map((y) => <option key={y} value={y}>{y}</option>)}
              </select>
            </Field>
            <Field id="f-make" label="Make *" error={errors1.make}>
              <select id="f-make" className={cls(errors1.make)} value={step1.make ?? ''} onChange={(e) => setStep1((p) => ({ ...p, make: e.target.value, model: '' }))}>
                <option value="">Select make</option>
                {makes.map((m) => <option key={m} value={m}>{m}</option>)}
              </select>
            </Field>
          </div>

          <Field id="f-model" label="Model *" error={errors1.model}>
            <select id="f-model" className={cls(errors1.model)} value={step1.model ?? ''} disabled={!step1.make} onChange={(e) => setStep1((p) => ({ ...p, model: e.target.value }))}>
              <option value="">{step1.make ? 'Select model' : 'Select a make first'}</option>
              {models.map((m) => <option key={m} value={m}>{m}</option>)}
            </select>
          </Field>

          <div className="grid-2">
            <Field id="f-vin" label="VIN (optional, improves accuracy)" error={errors1.vin}>
              <input id="f-vin" type="text" className={cls(errors1.vin)} value={step1.vin ?? ''} maxLength={17}
                placeholder="e.g. 1HGCM82633A004352"
                onChange={(e) => setStep1((p) => ({ ...p, vin: e.target.value.toUpperCase() }))} />
            </Field>
            <Field id="f-km" label="Mileage (km) *" error={errors1.mileage}>
              <input id="f-km" type="text" inputMode="numeric" className={cls(errors1.mileage)} value={step1.mileage ?? ''}
                placeholder="e.g. 85,000"
                onChange={(e) => setStep1((p) => ({ ...p, mileage: formatMileage(e.target.value) }))} />
            </Field>
          </div>

          <div className="field">
            <span className="field-label">Vehicle Condition *</span>
            <div className="cond-grid">
              {conditions.map((c) => (
                <button key={c} type="button" className="cond" aria-pressed={step1.condition === c} onClick={() => setStep1((p) => ({ ...p, condition: c }))}>
                  <strong>{c}</strong>
                  <span>{conditionDesc[c]}</span>
                </button>
              ))}
            </div>
            {errors1.condition && <p className="err" role="alert">Please select a condition</p>}
          </div>

          <Field id="f-notes" label="Additional Notes (optional)">
            <textarea id="f-notes" className="input" rows={3} style={{ resize: 'vertical' }} value={step1.comments ?? ''}
              placeholder="Known issues, recent service, modifications, extras included..."
              onChange={(e) => setStep1((p) => ({ ...p, comments: e.target.value }))} />
          </Field>

          <div className="field" style={{ marginBottom: 26 }}>
            <span className="field-label">Photos <span style={{ fontWeight: 400, color: 'var(--color-muted)' }}>(3+ recommended)</span></span>
            <label className="drop">
              <input type="file" multiple accept="image/*" onChange={handleFileChange} style={{ display: 'none' }} aria-label="Upload vehicle photos" />
              <Icon name="camera" />
              <p style={{ fontSize: 14, fontWeight: 600 }}>Click to upload photos</p>
              <p style={{ fontSize: 12, color: 'var(--color-muted)', marginTop: 2 }}>JPEG, PNG, HEIC. Up to 10 photos. More photos means a better offer.</p>
            </label>
            {files.length > 0 && (
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginTop: 10 }}>
                {files.map((f, i) => (
                  <span key={i} className="chip">
                    <span style={{ maxWidth: 120, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{f.name}</span>
                    <button type="button" onClick={() => setFiles((p) => p.filter((_, idx) => idx !== i))} aria-label={`Remove ${f.name}`}>×</button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <button type="button" className="btn btn-dark btn-block" onClick={handleStep1Submit}>
            Continue to Contact Info <Icon name="arrow" size={18} stroke={2.2} />
          </button>
          <p className="fine">No obligation. Free in 2 minutes.</p>
        </div>
      )}

      {step === 2 && (
        <div>
          <div className="summary">
            Vehicle: <strong>{step1.year} {step1.make} {step1.model}</strong> | {step1.mileage} km | {step1.condition}
          </div>

          <h3 className="h3" style={{ fontSize: 24, marginBottom: 6 }}>Where Should We Send Your Offer?</h3>
          <p style={{ fontSize: 14, color: 'var(--color-muted)', marginBottom: 24 }}>We&rsquo;ll send your guaranteed offer here and schedule a free pickup at your convenience.</p>

          <div className="grid-2">
            <Field id="f-first" label="First Name *" error={errors2.firstName}>
              <input id="f-first" type="text" className={cls(errors2.firstName)} value={step2.firstName ?? ''} placeholder="Jane" autoComplete="given-name"
                onChange={(e) => setStep2((p) => ({ ...p, firstName: e.target.value }))} />
            </Field>
            <Field id="f-last" label="Last Name *" error={errors2.lastName}>
              <input id="f-last" type="text" className={cls(errors2.lastName)} value={step2.lastName ?? ''} placeholder="Doe" autoComplete="family-name"
                onChange={(e) => setStep2((p) => ({ ...p, lastName: e.target.value }))} />
            </Field>
          </div>

          <Field id="f-email" label="Email Address *" error={errors2.email}>
            <input id="f-email" type="email" className={cls(errors2.email)} value={step2.email ?? ''} placeholder="jane@example.com" autoComplete="email"
              onChange={(e) => setStep2((p) => ({ ...p, email: e.target.value }))} />
          </Field>

          <Field id="f-phone" label="Phone Number *" error={errors2.phone}>
            <input id="f-phone" type="tel" className={cls(errors2.phone)} value={step2.phone ?? ''} placeholder="+1 (416) 000-0000" autoComplete="tel"
              onChange={(e) => setStep2((p) => ({ ...p, phone: e.target.value }))} />
          </Field>

          {/* Honeypot: hidden from people, bots fill it in */}
          <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden="true" value={company}
            onChange={(e) => setCompany(e.target.value)} style={{ position: 'absolute', left: -9999, width: 1, height: 1, opacity: 0 }} />

          {sendError && <p className="err" role="alert" style={{ fontSize: 14, marginBottom: 12 }}>{sendError}</p>}

          <div style={{ display: 'flex', gap: 12, marginTop: 8 }}>
            <button type="button" className="btn btn-soft" onClick={() => setStep(1)}>Back</button>
            <button type="button" className="btn btn-primary" style={{ flex: 1 }} disabled={submitting} onClick={handleStep2Submit}>
              {submitting ? (files.length ? 'Uploading photos...' : 'Sending...') : <>Get My Free Offer <Icon name="arrow" size={18} stroke={2.2} /></>}
            </button>
          </div>
          <p className="fine">By submitting, you agree to be contacted by SellYourAuto.ca. Your information is never sold or shared.</p>
        </div>
      )}
    </div>
  )
}
