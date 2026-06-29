import { useForm, Controller } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X } from 'lucide-react'

const FEATURE_FLAGS = [
  { key: 'daily_logs',        label: 'Daily Site Logs' },
  { key: 'photo_upload',      label: 'Photo Upload' },
  { key: 'worker_tracking',   label: 'Worker Tracking' },
  { key: 'material_requests', label: 'Material Requests' },
  { key: 'progress_reports',  label: 'Progress Reports' },
  { key: 'whatsapp_alerts',   label: 'WhatsApp Alerts' },
  { key: 'api_access',        label: 'API Access' },
  { key: 'custom_branding',   label: 'Custom Branding' },
]

const schema = z.object({
  name: z.string().min(2, 'Name required'),
  price: z.coerce.number().min(0),
  currency: z.string().default('LKR'),
  max_sites: z.coerce.number().min(1),
  max_managers: z.coerce.number().min(1),
  max_storage_gb: z.coerce.number().min(1),
  features: z.record(z.boolean()),
})

/**
 * PackageEditor — modal for creating or editing a package.
 * pkg: existing package data (null = create mode)
 * onClose: close callback
 * onSave: (data) => Promise
 */
export default function PackageEditor({ pkg, onClose, onSave }) {
  const isEdit = Boolean(pkg)
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: pkg?.name || '',
      price: pkg?.price || 0,
      currency: pkg?.currency || 'LKR',
      max_sites: pkg?.max_sites || 5,
      max_managers: pkg?.max_managers || 10,
      max_storage_gb: pkg?.max_storage_gb || 20,
      features: pkg?.features || Object.fromEntries(FEATURE_FLAGS.map((f) => [f.key, false])),
    },
  })

  const onSubmit = async (data) => {
    await onSave(data)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={onClose} />
      <div className="relative ct-card w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-navy-border sticky top-0 bg-navy-secondary z-10">
          <h3 className="text-sm font-semibold text-offwhite">{isEdit ? `Edit ${pkg.name}` : 'Create New Package'}</h3>
          <button onClick={onClose} className="text-muted hover:text-offwhite">
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="p-5 space-y-5">
          {/* Basic info */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="ct-label">Package Name</label>
              <input className={`ct-input w-full mt-1 ${errors.name ? 'border-danger' : ''}`} {...register('name')} />
              {errors.name && <p className="text-xs text-danger mt-1">{errors.name.message}</p>}
            </div>
            <div>
              <label className="ct-label">Monthly Price (LKR)</label>
              <input type="number" className="ct-input w-full mt-1" {...register('price')} />
            </div>
            <div>
              <label className="ct-label">Max Sites</label>
              <input type="number" className="ct-input w-full mt-1" {...register('max_sites')} placeholder="999 = unlimited" />
            </div>
            <div>
              <label className="ct-label">Max Managers</label>
              <input type="number" className="ct-input w-full mt-1" {...register('max_managers')} placeholder="999 = unlimited" />
            </div>
            <div>
              <label className="ct-label">Storage (GB)</label>
              <input type="number" className="ct-input w-full mt-1" {...register('max_storage_gb')} />
            </div>
          </div>

          {/* Feature flags */}
          <div>
            <h4 className="text-sm font-semibold text-offwhite mb-3 border-b border-navy-border pb-2">Feature Flags</h4>
            <div className="grid grid-cols-2 gap-3">
              {FEATURE_FLAGS.map((f) => (
                <label key={f.key} className="flex items-center gap-2.5 cursor-pointer group">
                  <input
                    type="checkbox"
                    className="rounded border-navy-border bg-navy-primary accent-gold h-4 w-4"
                    {...register(`features.${f.key}`)}
                  />
                  <span className="text-sm text-offwhite group-hover:text-gold transition-colors">{f.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="ct-btn-secondary">Cancel</button>
            <button type="submit" disabled={isSubmitting} className="ct-btn-primary">
              {isSubmitting ? 'Saving…' : isEdit ? 'Save Changes' : 'Create Package'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
