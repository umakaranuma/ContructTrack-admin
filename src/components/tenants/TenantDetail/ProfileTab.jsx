import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Save } from 'lucide-react'

const schema = z.object({
  company: z.string().min(2),
  owner_name: z.string().min(2),
  owner_email: z.string().email(),
  owner_phone: z.string().min(7),
  address: z.string().optional(),
})

/**
 * ProfileTab — displays and allows editing of tenant company + owner information.
 * Edit is restricted to support+ role (enforced on backend too).
 */
export default function ProfileTab({ tenant, canEdit, onSave, saving }) {
  const { register, handleSubmit, formState: { errors, isDirty } } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      company: tenant?.company || '',
      owner_name: tenant?.owner_name || '',
      owner_email: tenant?.owner_email || '',
      owner_phone: tenant?.owner_phone || '',
      address: tenant?.address || '',
    },
  })

  return (
    <form onSubmit={handleSubmit(onSave)} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Company info */}
        <div className="ct-card p-5 space-y-4">
          <h4 className="text-sm font-semibold text-offwhite border-b border-navy-border pb-2">Company Information</h4>

          <div>
            <label className="ct-label">Company Name</label>
            <input
              className={`ct-input w-full mt-1 ${errors.company ? 'border-danger' : ''}`}
              {...register('company')}
              disabled={!canEdit}
            />
          </div>
          <div>
            <label className="ct-label">Address</label>
            <textarea
              rows={3}
              className={`ct-input w-full mt-1 resize-none ${errors.address ? 'border-danger' : ''}`}
              {...register('address')}
              disabled={!canEdit}
            />
          </div>
        </div>

        {/* Owner info */}
        <div className="ct-card p-5 space-y-4">
          <h4 className="text-sm font-semibold text-offwhite border-b border-navy-border pb-2">Owner Details</h4>

          <div>
            <label className="ct-label">Full Name</label>
            <input
              className={`ct-input w-full mt-1 ${errors.owner_name ? 'border-danger' : ''}`}
              {...register('owner_name')}
              disabled={!canEdit}
            />
          </div>
          <div>
            <label className="ct-label">Email</label>
            <input
              type="email"
              className={`ct-input w-full mt-1 ${errors.owner_email ? 'border-danger' : ''}`}
              {...register('owner_email')}
              disabled={!canEdit}
            />
          </div>
          <div>
            <label className="ct-label">Phone</label>
            <input
              className={`ct-input w-full mt-1 ${errors.owner_phone ? 'border-danger' : ''}`}
              {...register('owner_phone')}
              disabled={!canEdit}
            />
          </div>
        </div>
      </div>

      {/* Read-only metadata */}
      <div className="ct-card p-5">
        <h4 className="text-sm font-semibold text-offwhite border-b border-navy-border pb-2 mb-4">Account Metadata</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { label: 'Tenant ID', value: tenant?.id },
            { label: 'Registered', value: tenant?.registered },
            { label: 'Last Login', value: tenant?.last_login },
            { label: 'Current Status', value: tenant?.status?.toUpperCase() },
          ].map((m) => (
            <div key={m.label}>
              <span className="ct-label">{m.label}</span>
              <div className="text-sm text-offwhite font-mono mt-0.5">{m.value || '—'}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Save button — only when editable + dirty */}
      {canEdit && isDirty && (
        <div className="flex justify-end">
          <button type="submit" disabled={saving} className="ct-btn-primary flex items-center gap-2">
            <Save className="h-4 w-4" />
            {saving ? 'Saving…' : 'Save Changes'}
          </button>
        </div>
      )}
    </form>
  )
}
