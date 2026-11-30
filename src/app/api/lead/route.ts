import { leadSchema, type Lead } from '@/lib/schemas'

// Resend only has sarodev.com verified, so leads are sent from there
const LEAD_FROM = process.env.LEAD_FROM ?? 'SellYourAuto Leads <leads@sarodev.com>'
const LEAD_TO = process.env.LEAD_TO ?? 'info@sellyourauto.ca'

function esc(s: string) {
  return s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c] as string))
}

function leadEmail(d: Lead) {
  const name = `${d.firstName} ${d.lastName}`.trim()
  const vehicle = `${d.year} ${d.make} ${d.model}`
  const rows: [string, string | undefined][] = [
    ['Vehicle', vehicle],
    ['Mileage', `${d.mileage} km`],
    ['Condition', d.condition],
    ['VIN', d.vin],
    ['Notes', d.comments],
    ['Name', name],
    ['Email', d.email],
    ['Phone', d.phone],
    ['Photos', d.photos.length ? `${d.photos.length} attached` : 'None'],
  ]
  const body = rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:7px 16px 7px 0;color:#5B6483;font:600 12px/1.5 Arial,sans-serif;white-space:nowrap;vertical-align:top">${k}</td><td style="padding:7px 0;color:#060B26;font:400 14px/1.6 Arial,sans-serif">${esc(String(v)).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')
  const html = `
    <div style="max-width:580px;margin:0 auto;font-family:Arial,sans-serif">
      <div style="background:#060B26;padding:22px 24px;border-bottom:4px solid #00B2D8">
        <span style="color:#fff;font:800 18px/1 Arial">New appraisal request</span>
      </div>
      <div style="border:1px solid #E1E5F0;border-top:0;padding:24px">
        <table style="border-collapse:collapse;width:100%">${body}</table>
        <p style="margin:22px 0 0;color:#8A92AE;font:400 11px/1.5 Arial">Reply to this email to answer ${esc(d.firstName)} directly.</p>
      </div>
    </div>`
  return { subject: `New appraisal: ${vehicle} | ${name}`, html }
}

const json = (data: unknown, status = 200) => Response.json(data, { status })

export async function POST(request: Request) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json({ error: 'Invalid request' }, 400)
  }

  const result = leadSchema.safeParse(body)
  if (!result.success) return json({ error: 'Please check the form and try again.' }, 422)

  // Bots fill the hidden field; pretend it worked and drop it
  if (result.data.company) return json({ ok: true })

  const apiKey = process.env.RESEND_API_KEY
  if (!apiKey) {
    console.error('[lead] RESEND_API_KEY is not set, lead not sent')
    return json({ error: 'Submissions are temporarily unavailable. Please email info@sellyourauto.ca.' }, 503)
  }

  const { subject, html } = leadEmail(result.data)
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        from: LEAD_FROM,
        to: [LEAD_TO],
        reply_to: result.data.email,
        subject,
        html,
        attachments: result.data.photos.map((p) => ({ filename: p.filename, content: p.content })),
      }),
    })
    if (!res.ok) {
      console.error('[lead] Resend error', res.status, await res.text())
      return json({ error: 'We could not send your request. Please try again.' }, 502)
    }
  } catch (err) {
    console.error('[lead] send failed', err)
    return json({ error: 'We could not send your request. Please try again.' }, 502)
  }

  return json({ ok: true })
}
