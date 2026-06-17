export default function DetailsPanel({ bizName, setBizName, product, setProduct, tagline, setTagline, tone, setTone, tones }) {
  return (
    <div className="panel">
      <div className="panel-title">
        <span className="panel-title-icon">✏️</span> Business Details
      </div>

      <div className="field">
        <label className="field-label">Business name</label>
        <input className="field-input" type="text" placeholder="e.g. Sharma Sweets & Bakery"
          value={bizName} onChange={e => setBizName(e.target.value)} maxLength={60} />
        <div className="char-count">{bizName.length}/60</div>
      </div>

      <div className="field">
        <label className="field-label">What do you want to promote?</label>
        <input className="field-input" type="text" placeholder="e.g. Special Diwali Gift Boxes"
          value={product} onChange={e => setProduct(e.target.value)} maxLength={80} />
        <div className="char-count">{product.length}/80</div>
      </div>

      <div className="field">
        <label className="field-label">Key message / tagline</label>
        <textarea className="field-input field-textarea"
          placeholder="e.g. Handmade with love. Order now for same-day delivery!"
          value={tagline} onChange={e => setTagline(e.target.value)} maxLength={150} />
        <div className="char-count">{tagline.length}/150</div>
      </div>

      <div className="field">
        <label className="field-label">Ad tone</label>
        <div className="tag-row">
          {tones.map(t => (
            <button key={t} className={`tag ${tone === t ? 'active' : ''}`} onClick={() => setTone(t)}>{t}</button>
          ))}
        </div>
      </div>
    </div>
  )
}
