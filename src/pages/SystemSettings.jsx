/**
 * System Settings — /admin/system
 * Internal platform configuration: email, WhatsApp/SMS, payment gateways,
 * storage, and global feature flags.
 * Only Super Admins can write; Support/Finance see read-only view.
 */
import { useState } from 'react'
import useAuthStore from '../store/authStore'
import api from '../services/api'

const SECTIONS = [
  { id: 'email',    label: 'Email',            icon: '📧' },
  { id: 'whatsapp', label: 'WhatsApp / SMS',   icon: '💬' },
  { id: 'payments', label: 'Payment Gateways', icon: '💳' },
  { id: 'storage',  label: 'Storage',          icon: '☁️' },
  { id: 'flags',    label: 'Feature Flags',    icon: '🚩' },
]

export default function SystemSettings() {
  const { user }     = useAuthStore()
  const isSuperAdmin = user?.admin_role === 'super_admin'
  const [section, setSection] = useState('email')

  if (!isSuperAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center">
        <div className="text-5xl mb-4">🔒</div>
        <h2 className="text-xl font-semibold text-off-white mb-2">Access Restricted</h2>
        <p className="text-muted">System settings are only accessible to Super Admins.</p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-title">System Settings</h1>
        <p className="text-muted text-sm mt-1">Platform-level configuration — changes affect all tenants</p>
      </div>

      <div className="flex gap-6">
        {/* Vertical tabs */}
        <aside className="w-52 shrink-0">
          <nav className="space-y-1">
            {SECTIONS.map(s => (
              <button
                key={s.id}
                onClick={() => setSection(s.id)}
                className={`w-full text-left px-4 py-2.5 rounded-lg text-sm flex items-center gap-3 transition-colors ${
                  section === s.id
                    ? 'bg-gold/10 text-gold font-medium'
                    : 'text-muted hover:bg-white/5 hover:text-off-white'
                }`}
              >
                <span>{s.icon}</span> {s.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="flex-1 min-w-0">
          {section === 'email'    && <EmailSection />}
          {section === 'whatsapp' && <WhatsAppSection />}
          {section === 'payments' && <PaymentSection />}
          {section === 'storage'  && <StorageSection />}
          {section === 'flags'    && <FeatureFlagsSection />}
        </div>
      </div>
    </div>
  )
}

// ─── Helpers ──────────────────────────────────────────────────────────────────
function Field({ label, type = 'text', value, onChange, readOnly, hint }) {
  return (
    <div>
      <label className="form-label">{label}</label>
      {hint && <p className="text-muted text-xs mb-1">{hint}</p>}
      <input
        type={type}
        className={`input-field w-full ${readOnly ? 'opacity-50 cursor-not-allowed' : ''}`}
        value={value}
        onChange={onChange}
        readOnly={readOnly}
      />
    </div>
  )
}

function SaveButton({ saving, onClick }) {
  return (
    <button onClick={onClick} disabled={saving} className="btn-primary mt-2">
      {saving ? 'Saving…' : 'Save Changes'}
    </button>
  )
}

// ─── Email ────────────────────────────────────────────────────────────────────
function EmailSection() {
  const [form, setForm] = useState({
    host: 'smtp.gmail.com', port: '587', user: 'fynux.bussiness@gmail.com',
    password: '••••••••••••••••', tls: true, from: 'fynux.bussiness@gmail.com',
  })
  const [saving, setSaving] = useState(false)
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  const TEMPLATES = ['Welcome Email', 'Invoice', 'Trial Ending', 'Payment Failed', 'Password Reset']
  const [activeTemplate, setActiveTemplate] = useState('Welcome Email')
  const [templateBody, setTemplateBody] = useState('Hi {{full_name}},\n\nWelcome to ConstructTrack!\n\nYour free trial is now active.\n\n— The ConstructTrack Team')

  return (
    <div className="space-y-5">
      <div className="card space-y-4">
        <h2 className="section-title">SMTP Configuration</h2>
        <div className="grid grid-cols-2 gap-4">
          <Field label="SMTP Host"   value={form.host}     onChange={set('host')} />
          <Field label="SMTP Port"   value={form.port}     onChange={set('port')} type="number" />
          <Field label="From Address" value={form.from}    onChange={set('from')} />
          <Field label="Username"    value={form.user}     onChange={set('user')} />
          <Field label="Password"    value={form.password} onChange={set('password')} type="password" />
        </div>
        <SaveButton saving={saving} onClick={async () => {
          setSaving(true)
          try { await api.patch('/api/admin/system/email/', form) } catch {}
          setSaving(false)
        }} />
      </div>

      {/* Email template editor */}
      <div className="card space-y-4">
        <h2 className="section-title">Email Templates</h2>
        <div className="flex gap-2 flex-wrap">
          {TEMPLATES.map(t => (
            <button
              key={t}
              onClick={() => setActiveTemplate(t)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                activeTemplate === t
                  ? 'border-gold text-gold bg-gold/10'
                  : 'border-white/10 text-muted hover:text-off-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div>
          <label className="form-label">{activeTemplate} — Body</label>
          <textarea
            className="input-field w-full h-36 resize-none font-mono text-xs"
            value={templateBody}
            onChange={e => setTemplateBody(e.target.value)}
          />
          <p className="text-muted text-xs mt-1">Variables: {'{{full_name}}'}, {'{{company_name}}'}, {'{{trial_end}}'}, {'{{amount}}'}</p>
        </div>
        <button className="btn-primary text-sm">Save Template</button>
      </div>
    </div>
  )
}

// ─── WhatsApp / SMS ───────────────────────────────────────────────────────────
function WhatsAppSection() {
  const [form, setForm] = useState({
    meta_token: '', phone_number_id: '', waba_id: '',
    dialog_key: '', dialog_url: 'https://sms.dialog.lk/api/v2/send',
  })
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  return (
    <div className="space-y-5">
      <div className="card space-y-4">
        <h2 className="section-title">Meta WhatsApp Business</h2>
        <Field label="API Token"       value={form.meta_token}      onChange={set('meta_token')} type="password" />
        <Field label="Phone Number ID" value={form.phone_number_id} onChange={set('phone_number_id')} />
        <Field label="WABA ID"         value={form.waba_id}         onChange={set('waba_id')} />
        <button className="btn-primary">Save WhatsApp Config</button>
      </div>

      <div className="card space-y-4">
        <h2 className="section-title">Dialog SMS (Sri Lanka)</h2>
        <Field label="API Key"     value={form.dialog_key} onChange={set('dialog_key')} type="password" />
        <Field label="API URL"     value={form.dialog_url} onChange={set('dialog_url')} />
        <button className="btn-primary">Save SMS Config</button>
      </div>
    </div>
  )
}

// ─── Payment Gateways ─────────────────────────────────────────────────────────
function PaymentSection() {
  return (
    <div className="space-y-5">
      <div className="card space-y-4">
        <h2 className="section-title">PayHere</h2>
        <Field label="Merchant ID" value="test_merchant_001" onChange={() => {}} />
        <Field label="Merchant Secret" value="••••••••••••••••" type="password" onChange={() => {}} />
        <Field
          label="Webhook URL (read-only)"
          value="https://api.constructtrack.lk/api/payments/webhook/payhere/"
          readOnly
          hint="Copy this URL into your PayHere merchant dashboard."
        />
        <button className="btn-primary">Save PayHere Config</button>
      </div>

      <div className="card space-y-4">
        <h2 className="section-title">Webxpay</h2>
        <Field label="API Key"    value="" onChange={() => {}} type="password" />
        <Field label="API Secret" value="" onChange={() => {}} type="password" />
        <Field
          label="Webhook URL (read-only)"
          value="https://api.constructtrack.lk/api/payments/webhook/webxpay/"
          readOnly
        />
        <button className="btn-primary">Save Webxpay Config</button>
      </div>
    </div>
  )
}

// ─── Storage ──────────────────────────────────────────────────────────────────
function StorageSection() {
  const usedGB  = 12.4
  const totalGB = 100

  return (
    <div className="card space-y-5">
      <h2 className="section-title">Storage — Supabase / S3</h2>

      {/* Usage meter */}
      <div>
        <div className="flex justify-between text-sm mb-2">
          <span className="text-muted">Used</span>
          <span className="font-mono text-off-white">{usedGB} GB / {totalGB} GB</span>
        </div>
        <div className="h-3 bg-white/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gold rounded-full"
            style={{ width: `${(usedGB / totalGB) * 100}%` }}
          />
        </div>
      </div>

      <Field label="Supabase URL"          value="" onChange={() => {}} hint="e.g. https://xxx.supabase.co" />
      <Field label="Supabase Service Key"  value="" onChange={() => {}} type="password" />
      <Field label="Bucket Name"           value="tuitionos-media" onChange={() => {}} />
      <Field label="Max Photo Size (MB)"   value="10" onChange={() => {}} type="number" />
      <button className="btn-primary">Save Storage Config</button>
    </div>
  )
}

// ─── Feature Flags ────────────────────────────────────────────────────────────
function FeatureFlagsSection() {
  const [flags, setFlags] = useState({
    free_trial_enabled: true,
    trial_days: 7,
    maintenance_mode: false,
  })

  function Toggle({ id, label, desc }) {
    return (
      <div className="flex items-start justify-between py-3 border-b border-white/5">
        <div>
          <p className="text-off-white text-sm font-medium">{label}</p>
          {desc && <p className="text-muted text-xs mt-0.5">{desc}</p>}
        </div>
        <div
          onClick={() => setFlags(p => ({ ...p, [id]: !p[id] }))}
          className={`mt-0.5 w-10 h-5 rounded-full cursor-pointer transition-colors relative shrink-0 ${flags[id] ? 'bg-gold' : 'bg-white/10'}`}
        >
          <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${flags[id] ? 'translate-x-5' : 'translate-x-0.5'}`} />
        </div>
      </div>
    )
  }

  return (
    <div className="card space-y-1">
      <h2 className="section-title mb-3">Global Feature Flags</h2>

      <Toggle
        id="free_trial_enabled"
        label="Enable Free Trial"
        desc="When off, checkout requires payment immediately."
      />
      <div className="py-3 border-b border-white/5">
        <label className="form-label">Trial Length (days)</label>
        <input
          type="number"
          className="input-field w-24 mt-1"
          value={flags.trial_days}
          onChange={e => setFlags(p => ({ ...p, trial_days: Number(e.target.value) }))}
          disabled={!flags.free_trial_enabled}
        />
      </div>
      <Toggle
        id="maintenance_mode"
        label="Maintenance Mode"
        desc="Shows a maintenance notice to all portal users. Keep this off in normal operation."
      />

      {flags.maintenance_mode && (
        <div className="mt-2 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 text-sm">
          ⚠️ Maintenance mode is ON — all customer portals show a maintenance screen.
        </div>
      )}

      <button className="btn-primary mt-4">Save Flags</button>
    </div>
  )
}
