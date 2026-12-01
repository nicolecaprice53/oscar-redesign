export function PrototypeToolbar({
  registrationActive,
  onOpen,
  onClose,
}: {
  registrationActive: boolean
  onOpen: () => void
  onClose: () => void
}) {
  return (
  <aside className="prototype-toolbar" aria-label="Prototype controls">
    <div>
      <strong>Tester controls</strong>
    </div>
    <div className="prototype-switch" role="group" aria-label="Choose registration state">
      <button
        className={registrationActive ? 'active' : ''}
        onClick={onOpen}
        type="button"
      >
        Registration open
      </button>
      <button
        className={!registrationActive ? 'active' : ''}
        onClick={onClose}
        type="button"
      >
        Registration closed
      </button>
    </div>
  </aside>
  )
}
