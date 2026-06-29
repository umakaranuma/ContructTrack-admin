import { useState } from 'react'
import { X, AlertTriangle } from 'lucide-react'

/**
 * ConfirmModal — used before ALL destructive admin actions.
 * Props:
 *   isOpen: boolean
 *   onClose: () => void
 *   onConfirm: () => void
 *   title: string
 *   description: string
 *   confirmWord: string — user must type this exactly (default: "CONFIRM")
 *   isDanger: boolean — red button vs gold
 *   loading: boolean
 */
export default function ConfirmModal({
  isOpen,
  onClose,
  onConfirm,
  title = 'Confirm Action',
  description,
  confirmWord = 'CONFIRM',
  isDanger = false,
  loading = false,
}) {
  const [typed, setTyped] = useState('')

  if (!isOpen) return null

  const isMatch = typed === confirmWord

  const handleConfirm = () => {
    if (!isMatch) return
    onConfirm()
  }

  const handleClose = () => {
    setTyped('')
    onClose()
  }

  return (
    // Backdrop
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={handleClose} />
      <div className="relative ct-card w-full max-w-md p-6 shadow-2xl">
        {/* Header */}
        <div className="flex items-start gap-3 mb-4">
          <div className={`flex-shrink-0 rounded-full p-2 ${isDanger ? 'bg-danger/20' : 'bg-warning/20'}`}>
            <AlertTriangle className={`h-5 w-5 ${isDanger ? 'text-danger' : 'text-warning'}`} />
          </div>
          <div className="flex-1">
            <h3 className="text-base font-semibold text-offwhite">{title}</h3>
            {description && <p className="mt-1 text-sm text-muted">{description}</p>}
          </div>
          <button onClick={handleClose} className="text-muted hover:text-offwhite transition-colors">
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Confirmation input */}
        <div className="mb-5">
          <label className="ct-label">
            Type <span className="font-mono text-gold">{confirmWord}</span> to proceed
          </label>
          <input
            type="text"
            className="ct-input w-full mt-1 font-mono"
            placeholder={confirmWord}
            value={typed}
            onChange={(e) => setTyped(e.target.value)}
            autoFocus
            onKeyDown={(e) => e.key === 'Enter' && isMatch && handleConfirm()}
          />
        </div>

        {/* Actions */}
        <div className="flex justify-end gap-3">
          <button onClick={handleClose} className="ct-btn-secondary">
            Cancel
          </button>
          <button
            onClick={handleConfirm}
            disabled={!isMatch || loading}
            className={isDanger ? 'ct-btn-danger' : 'ct-btn-primary'}
          >
            {loading ? 'Processing…' : 'Confirm'}
          </button>
        </div>
      </div>
    </div>
  )
}
