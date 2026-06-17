import { useRef, useState } from 'react'

export default function UploadPanel({ images, setImages }) {
  const inputRef = useRef()
  const [drag, setDrag] = useState(false)

  const addFiles = (files) => {
    Array.from(files).forEach(file => {
      if (images.length >= 6) return
      if (!file.type.startsWith('image/')) return
      const reader = new FileReader()
      reader.onload = e => setImages(prev => prev.length < 6 ? [...prev, { name: file.name, url: e.target.result }] : prev)
      reader.readAsDataURL(file)
    })
  }

  const onDrop = (e) => {
    e.preventDefault(); setDrag(false)
    addFiles(e.dataTransfer.files)
  }

  return (
    <div className="panel">
      <div className="panel-title">
        <span className="panel-title-icon">📸</span> Upload Product Images
      </div>

      <div
        className={`upload-zone ${drag ? 'drag-over' : ''}`}
        onClick={() => inputRef.current.click()}
        onDragOver={e => { e.preventDefault(); setDrag(true) }}
        onDragLeave={() => setDrag(false)}
        onDrop={onDrop}
      >
        <div className="upload-icon">☁️</div>
        <div className="upload-title">Drop images here or click to browse</div>
        <div className="upload-sub">PNG, JPG, WEBP · Max 10MB · Up to <span>6 images</span></div>
      </div>
      <input ref={inputRef} type="file" multiple accept="image/*" style={{ display: 'none' }}
        onChange={e => addFiles(e.target.files)} />

      {images.length > 0 && (
        <div className="img-grid">
          {images.map((img, i) => (
            <div className="img-thumb" key={i}>
              <img src={img.url} alt={img.name} />
              <button className="img-remove" onClick={() => setImages(prev => prev.filter((_, j) => j !== i))}>✕</button>
            </div>
          ))}
          {images.length < 6 && (
            <div className="img-add" onClick={() => inputRef.current.click()}>＋</div>
          )}
        </div>
      )}
    </div>
  )
}
