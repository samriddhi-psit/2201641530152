export default function UrlRow({ value, onChange, onRemove, disabled }) {
  const update = (k) => (e) => onChange({ ...value, [k]: e.target.value })
  return (
    <div className="row">
      <input className="input" placeholder="https://example.com/page"
             value={value.longUrl} onChange={update('longUrl')} disabled={disabled} />
      <input className="input" placeholder="validity (mins, default 30)"
             value={value.minutes} onChange={update('minutes')} disabled={disabled} />
      <input className="input" placeholder="preferred shortcode (optional)"
             value={value.customCode} onChange={update('customCode')} disabled={disabled} />
      <button className="remove" onClick={onRemove} disabled={disabled}>✕</button>
    </div>
  )
}
