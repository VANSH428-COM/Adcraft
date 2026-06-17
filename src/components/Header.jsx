export default function Header({ apiKey, onApiKey }) {
  return (
    <header className="header">
      <div className="logo">Ad<span>Craft</span></div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        <button
          onClick={onApiKey}
          className="header-badge"
          style={{ cursor: 'pointer', border: '0.5px solid rgba(99,102,241,0.3)', background: 'rgba(99,102,241,0.08)' }}
          title={apiKey ? 'API key configured' : 'Set your Anthropic API key'}
        >
          <span>{apiKey ? '🟢' : '🔑'}</span>
          <span>{apiKey ? 'API Connected' : 'Set API Key'}</span>
        </button>
        <span className="header-badge">✨ AI-Powered</span>
      </div>
    </header>
  )
}
