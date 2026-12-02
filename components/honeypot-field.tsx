/** Hidden from people and screen readers; bots tend to fill it in. */
export function HoneypotField() {
  return (
    <div className="hidden" aria-hidden="true">
      <label>
        Site web
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
    </div>
  )
}
