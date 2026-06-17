import { useState, useRef } from 'react'
import './App.css'

const TONES = ['Warm & Friendly','Bold & Exciting','Professional','Festive','Minimal']
const PLATFORMS = ['Instagram','Facebook','WhatsApp','YouTube']
const IMG_FORMATS = [
  { label: 'Square 1:1', icon: '⬛' },
  { label: 'Story 9:16', icon: '📱' },
  { label: 'Banner 16:9', icon: '🖥️' },
]
const VID_DURATIONS = [
  { label: '15 sec Reel', icon: '⚡' },
  { label: '30 sec Story', icon: '🎬' },
  { label: '60 sec Post', icon: '🎥' },
]
const STEPS = [
  'Analysing your images...',
  'Crafting ad copy...',
  'Applying brand layout...',
  'Rendering assets...',
  'Finalising output...',
]

export default function App() {
  const [images, setImages] = useState([])
  const [bizName, setBizName] = useState('')
  const [product, setProduct] = useState('')
  const [tagline, setTagline] = useState('')
  const [tone, setTone] = useState('Warm & Friendly')
  const [platform, setPlatform] = useState('Instagram')
  const [tab, setTab] = useState('image')
  const [imgFormat, setImgFormat] = useState(0)
  const [vidFormat, setVidFormat] = useState(0)
  const [generating, setGenerating] = useState(false)
  const [progress, setProgress] = useState(0)
  const [progressLabel, setProgressLabel] = useState('')
  const [results, setResults] = useState([])
  const [toast, setToast] = useState(null)
  const [apiKey, setApiKey] = useState(localStorage.getItem('adcraft_key') || '')
  const [showApiModal, setShowApiModal] = useState(false)
  const [apiInput, setApiInput] = useState('')
  const [dragOver, setDragOver] = useState(false)
  const fileRef = useRef()

  const showToast = (msg, icon = '✅') => {
    setToast({ msg, icon })
    setTimeout(() => setToast(null), 3000)
  }

  const handleFiles = (files) => {
    const arr = Array.from(files).slice(0, 6 - images.length)
    arr.forEach(file => {
      if (!file.type.startsWith('image/')) return
      const reader = new FileReader()
      reader.onload = e => setImages(prev => prev.length < 6 ? [...prev, { name: file.name, url: e.target.result }] : prev)
      reader.readAsDataURL(file)
    })
  }

  const handleDrop = (e) => {
    e.preventDefault(); setDragOver(false)
    handleFiles(e.dataTransfer.files)
  }

  const removeImage = (i) => setImages(prev => prev.filter((_, idx) => idx !== i))

  const reset = () => {
    setImages([]); setBizName(''); setProduct(''); setTagline('')
    setTone('Warm & Friendly'); setPlatform('Instagram')
    setResults([]); setProgress(0); setProgressLabel(''); setGenerating(false)
  }

  const generate = async () => {
    if (!bizName.trim() && !product.trim()) { showToast('Please enter your business name or product', '⚠️'); return }
    setGenerating(true); setResults([]); setProgress(0)
    for (let i = 0; i < STEPS.length; i++) {
      setProgressLabel(STEPS[i])
      setProgress(Math.round(((i + 1) / STEPS.length) * 95))
      await new Promise(r => setTimeout(r, 700))
    }
    setProgress(100); setProgressLabel('Done!')
    // Build mock results (replace with real API call using apiKey)
    const type = tab === 'image' ? IMG_FORMATS[imgFormat].label : VID_DURATIONS[vidFormat].label
    const adCopy = tagline || `${product || 'Our Products'} — ${tone} vibes for ${platform}!`
    setResults([
      { id: 1, label: `${tab === 'image' ? '🖼️' : '🎬'} ${type} · Version A`, copy: adCopy, img: images[0]?.url },
      { id: 2, label: `${tab === 'image' ? '🖼️' : '🎬'} ${type} · Version B`, copy: adCopy, img: images[1]?.url || images[0]?.url },
    ])
    setGenerating(false)
    showToast('Ads generated successfully!')
  }

  const download = (result) => {
    if (result.img) {
      const a = document.createElement('a'); a.href = result.img
      a.download = `adcraft-${Date.now()}.jpg`; a.click()
    } else {
      showToast('No image to download — add photos first', '⚠️')
    }
  }

  const saveKey = () => {
    localStorage.setItem('adcraft_key', apiInput)
    setApiKey(apiInput); setShowApiModal(false)
    showToast('API key saved!')
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">Ad<span>Craft</span></div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <button className="btn-secondary" onClick={() => { setApiInput(apiKey); setShowApiModal(true) }} style={{ padding: '6px 14px', fontSize: 12 }}>
            🔑 {apiKey ? 'API Key ✓' : 'Set API Key'}
          </button>
          <div className="header-badge">✨ AI-Powered</div>
        </div>
      </header>

      {/* Main */}
      <main className="main">
        <div className="grid-2">
          {/* Upload Panel */}
          <div className="panel">
            <div className="panel-title"><span className="panel-title-icon">📤</span> Upload Images</div>
            <div
              className={`upload-zone${dragOver ? ' drag-over' : ''}`}
              onClick={() => fileRef.current.click()}
              onDrop={handleDrop}
              onDragOver={(e) => { e.preventDefault(); setDragOver(true) }}
              onDragLeave={() => setDragOver(false)}
            >
              <div className="upload-icon">☁️</div>
              <p className="upload-title">Drop product images here</p>
              <p className="upload-sub">PNG, JPG, WEBP — up to 6 images — <span>click to browse</span></p>
            </div>
            <input ref={fileRef} type="file" multiple accept="image/*" style={{ display: 'none' }} onChange={e => handleFiles(e.target.files)} />
            {(images.length > 0 || true) && (
              <div className="img-grid">
                {images.map((img, i) => (
                  <div className="img-thumb" key={i}>
                    <img src={img.url} alt={img.name} />
                    <button className="img-remove" onClick={() => removeImage(i)}>✕</button>
                  </div>
                ))}
                {images.length < 6 && (
                  <div className="img-add" onClick={() => fileRef.current.click()}>+</div>
                )}
              </div>
            )}
          </div>

          {/* Details Panel */}
          <div className="panel">
            <div className="panel-title"><span className="panel-title-icon">✏️</span> Business Details</div>
            <div className="field">
              <label className="field-label">Business Name</label>
              <input className="field-input" value={bizName} onChange={e => setBizName(e.target.value)} placeholder="e.g. Sharma Sweets & Bakery" maxLength={60} />
              <div className="char-count">{bizName.length}/60</div>
            </div>
            <div className="field">
              <label className="field-label">What are you promoting?</label>
              <input className="field-input" value={product} onChange={e => setProduct(e.target.value)} placeholder="e.g. Special Diwali Gift Boxes" maxLength={80} />
              <div className="char-count">{product.length}/80</div>
            </div>
            <div className="field">
              <label className="field-label">Key Message / Tagline</label>
              <textarea className="field-input field-textarea" value={tagline} onChange={e => setTagline(e.target.value)} placeholder="e.g. Handmade with love. Order now for same-day delivery!" maxLength={150} />
              <div className="char-count">{tagline.length}/150</div>
            </div>
            <div className="field">
              <label className="field-label">Ad Tone</label>
              <div className="tag-row">
                {TONES.map(t => <button key={t} className={`tag${tone === t ? ' active' : ''}`} onClick={() => setTone(t)}>{t}</button>)}
              </div>
            </div>
          </div>
        </div>

        {/* Format & Preview */}
        <div className="grid-1">
          <div className="panel">
            <div className="panel-title"><span className="panel-title-icon">⚙️</span> Format & Preview</div>
            <div className="two-col">
              <div>
                <div className="tabs">
                  <button className={`tab-btn${tab === 'image' ? ' active' : ''}`} onClick={() => setTab('image')}>🖼️ Image Ads</button>
                  <button className={`tab-btn${tab === 'video' ? ' active' : ''}`} onClick={() => setTab('video')}>🎬 Video Ads</button>
                </div>
                {tab === 'image' ? (
                  <>
                    <label className="field-label">Format</label>
                    <div className="format-grid">
                      {IMG_FORMATS.map((f, i) => (
                        <div key={i} className={`format-card${imgFormat === i ? ' selected' : ''}`} onClick={() => setImgFormat(i)}>
                          <div className="format-card-icon">{f.icon}</div>
                          <div className="format-card-label">{f.label}</div>
                        </div>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <label className="field-label">Duration</label>
                    <div className="format-grid">
                      {VID_DURATIONS.map((d, i) => (
                        <div key={i} className={`format-card${vidFormat === i ? ' selected' : ''}`} onClick={() => setVidFormat(i)}>
                          <div className="format-card-icon">{d.icon}</div>
                          <div className="format-card-label">{d.label}</div>
                        </div>
                      ))}
                    </div>
                  </>
                )}
                <div style={{ marginTop: 18 }}>
                  <label className="field-label">Target Platform</label>
                  <div className="tag-row">
                    {PLATFORMS.map(p => <button key={p} className={`tag${platform === p ? ' active' : ''}`} onClick={() => setPlatform(p)}>{p}</button>)}
                  </div>
                </div>
              </div>

              <div>
                <label className="field-label">Output Preview</label>
                <div className="preview-box">
                  {results.length === 0 ? (
                    <div className="preview-empty">
                      <div className="preview-empty-icon">👁️</div>
                      <p>Generated ads will appear here</p>
                    </div>
                  ) : (
                    <div className="result-grid">
                      {results.map(r => (
                        <div className="result-card" key={r.id}>
                          <div className="result-card-media">
                            {r.img
                              ? <><img src={r.img} alt="ad" /><div className="result-card-overlay"><div className="result-card-overlay-text">{bizName || 'Your Business'}</div></div></>
                              : <div style={{ textAlign: 'center', padding: 16, color: 'var(--text-muted)', fontSize: 13 }}>
                                  <div style={{ fontSize: 28, marginBottom: 8 }}>🖼️</div>
                                  <div>{bizName || 'Your Business'}</div>
                                  <div style={{ fontSize: 11, color: 'var(--text-subtle)', marginTop: 4 }}>{r.copy}</div>
                                </div>}
                          </div>
                          <div className="result-card-footer">
                            <span className="result-card-label">{r.label}</span>
                            <div className="result-card-actions">
                              <button className="icon-btn" title="Download" onClick={() => download(r)}>⬇️</button>
                              <button className="icon-btn" title="Share" onClick={() => showToast('Share link copied!', '🔗')}>🔗</button>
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
                      {progressLabel}
                    </div>
                    <div className="progress-track">
                      <div className="progress-fill" style={{ width: `${progress}%` }} />
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Bottom Bar */}
      <div className="gen-bar">
        <button className="btn-secondary" onClick={reset}>↺ Reset</button>
        <button className="btn-primary" onClick={generate} disabled={generating}>
          {generating ? <><span className="spin">⚙️</span> Generating...</> : '✨ Generate Ad'}
        </button>
        {results.length > 0 && (
          <button className="btn-success" onClick={() => results.forEach(download)}>⬇️ Download All</button>
        )}
      </div>

      {/* Toast */}
      {toast && <div className="toast">{toast.icon} {toast.msg}</div>}

      {/* API Key Modal */}
      {showApiModal && (
        <div className="modal-backdrop" onClick={() => setShowApiModal(false)}>
          <div className="modal" onClick={e => e.stopPropagation()}>
            <div className="modal-title">🔑 Set API Key</div>
            <p className="modal-desc">
              Enter your OpenAI or Stability AI API key to enable real AI image generation.
              Your key is stored locally in your browser and never sent to our servers.
            </p>
            <div className="field">
              <label className="field-label">API Key</label>
              <input className="field-input" type="password" value={apiInput} onChange={e => setApiInput(e.target.value)} placeholder="sk-..." />
            </div>
            <p style={{ fontSize: 12, color: 'var(--text-subtle)', marginTop: 8 }}>
              Get a key at <a href="https://platform.openai.com/api-keys" target="_blank" rel="noreferrer" style={{ color: 'var(--indigo)' }}>platform.openai.com</a> or <a href="https://stability.ai" target="_blank" rel="noreferrer" style={{ color: 'var(--indigo)' }}>stability.ai</a>
            </p>
            <div className="modal-actions">
              <button className="btn-secondary" style={{ flex: 1 }} onClick={() => setShowApiModal(false)}>Cancel</button>
              <button className="btn-primary" style={{ flex: 1 }} onClick={saveKey}>Save Key</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
