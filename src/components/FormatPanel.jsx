export default function FormatPanel({
  adType, setAdType, formats, format, setFormat,
  platform, setPlatform, platforms,
  results, generating, progress, progressLabel, onDownload
}) {
  return (
    <div className="panel">
      <div className="panel-title">
        <span className="panel-title-icon">⚙️</span> Format & Preview
      </div>

      <div className="two-col">
        {/* Left: controls */}
        <div>
          <div className="tabs">
            <button className={`tab-btn ${adType === 'image' ? 'active' : ''}`} onClick={() => setAdType('image')}>
              🖼️ Image Ads
            </button>
            <button className={`tab-btn ${adType === 'video' ? 'active' : ''}`} onClick={() => setAdType('video')}>
              🎬 Video Ads
            </button>
          </div>

          <label className="field-label">{adType === 'image' ? 'Ad format' : 'Video duration'}</label>
          <div className="format-grid">
            {formats.map((f, i) => (
              <div key={i} className={`format-card ${format === i ? 'selected' : ''}`} onClick={() => setFormat(i)}>
                <div className="format-card-icon">{f.icon}</div>
                <div className="format-card-label">{f.label}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 18 }}>
            <label className="field-label">Target platform</label>
            <div className="tag-row">
              {platforms.map(p => (
                <button key={p} className={`tag ${platform === p ? 'active' : ''}`} onClick={() => setPlatform(p)}>{p}</button>
              ))}
            </div>
          </div>
        </div>

        {/* Right: preview */}
        <div>
          <label className="field-label">Preview</label>
          <div className="preview-box">
            {results.length === 0 && !generating && (
              <div className="preview-empty">
                <div className="preview-empty-icon">👁️</div>
                <p>Your generated ads will appear here</p>
              </div>
            )}
            {generating && (
              <div className="preview-empty">
                <div style={{ fontSize: 32, marginBottom: 10 }} className="spin">⚙️</div>
                <p style={{ fontSize: 13, color: 'var(--text-muted)' }}>{progressLabel || 'Processing…'}</p>
              </div>
            )}
            {results.length > 0 && !generating && (
              <div className="result-grid">
                {results.map((r, i) => (
                  <div className="result-card" key={i}>
                    <div className="result-card-media">
                      {r.img
                        ? <img src={r.img.url} alt="ad" />
                        : <span style={{ fontSize: 28 }}>{adType === 'video' ? '🎬' : '🖼️'}</span>
                      }
                      <div className="result-card-overlay">
                        <div className="result-card-overlay-text">{r.headline}</div>
                      </div>
                    </div>
                    <div style={{ padding: '10px 12px' }}>
                      <div style={{ fontSize: 12, color: 'var(--text-muted)', marginBottom: 4 }}>{r.subtext}</div>
                      <div style={{ fontSize: 11, color: 'var(--indigo)', fontWeight: 600 }}>👉 {r.cta}</div>
                    </div>
                    <div className="result-card-footer">
                      <span className="result-card-label">{adType === 'video' ? '🎬' : '🖼️'} Ad {i + 1}</span>
                      <div className="result-card-actions">
                        <button className="icon-btn" title="Download" onClick={() => onDownload(r, i)}>⬇️</button>
                        <button className="icon-btn" title="Copy text"
                          onClick={() => navigator.clipboard?.writeText(`${r.headline}\n${r.subtext}\n${r.cta}`)}>
                          📋
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {(generating || progress > 0) && (
            <div className="progress-wrap">
              <div className="progress-label">
                {generating && <span className="spin">⚙️</span>}
                <span>{progressLabel}</span>
                <span style={{ marginLeft: 'auto', color: 'var(--indigo)' }}>{progress}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: progress + '%' }} />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
