import { useEffect, useRef, useState } from 'react'
import type { RegistrationRow } from '../data/courses'

// Asks for confirmation before withdrawing. Returns a function to request a withdraw and the dialog to render.
export function useWithdrawConfirmation(onWithdraw: (course: RegistrationRow) => void) {
  const [pending, setPending] = useState<RegistrationRow | null>(null)
  const dialog = (
    <WithdrawDialog
      course={pending}
      onCancel={() => setPending(null)}
      onConfirm={() => {
        if (pending) onWithdraw(pending)
        setPending(null)
      }}
    />
  )
  return [setPending, dialog] as const
}

function WithdrawDialog({
  course,
  onCancel,
  onConfirm,
}: {
  course: RegistrationRow | null
  onCancel: () => void
  onConfirm: () => void
}) {
  const dialogRef = useRef<HTMLDialogElement>(null)

  // Native modal dialog: traps focus, closes on Escape, and dims the page
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (course && !dialog.open) dialog.showModal()
    if (!course && dialog.open) dialog.close()
  }, [course])

  return (
    <dialog aria-labelledby="withdraw-dialog-title" className="confirm-dialog" onClose={onCancel} ref={dialogRef}>
      <h2 id="withdraw-dialog-title">Withdraw from <em>{course?.title}</em> <span className="nowrap">({course?.details})?</span></h2>
      <p>You will lose your spot and may not be able to re-enroll.</p>
      <div className="confirm-dialog-actions">
        <button autoFocus className="outline-button confirm-cancel" onClick={onCancel} type="button">
          Cancel
        </button>
        <button className="confirm-withdraw" onClick={onConfirm} type="button">
          Withdraw
        </button>
      </div>
    </dialog>
  )
}
