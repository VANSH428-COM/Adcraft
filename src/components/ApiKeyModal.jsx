import { useState } from 'react'

export default function ApiKeyModal({ onSave, onClose }) {
  const [key, setKey] = useState('')
  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <div className="modal-title">🔑 Anthropic API Key</div>
        <div className="modal-desc">
          AdCraft uses Claude AI to generate your ad copy. Enter your Anthropic API key to get started.<br /><br />
          Don't have one? Get it free at{' '}
          <a href="https://console.anthropic.com" target="_blank" rel="noreferrer"
            style={{ color: 'var(--indigo)' }}>console.anthropic.com</a>
          <br /><br />
          <span style={{ fontSize: 11, color: 'var(--text-subtle)' }}>
            Your key is stored only in your browser and never sent to our servers.
          </span>
        </div>
        <input
          className="field-input"
          type="password"
          placeholder="sk-ant-..."
          value={key}
          onChange={e => setKey(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && key && onSave(key)}
          autoFocus
        />
        <div className="modal-actions">
          <button className="btn-secondary" style={{ flex: 1 }} onClick={onClose}>Cancel</button>
          <button className="btn-primary" style={{ flex: 2 }} onClick={() => key && onSave(key)} disabled={!key}>
            Save & Continue
          </button>
        </div>
      </div>
    </div>
  )
}
