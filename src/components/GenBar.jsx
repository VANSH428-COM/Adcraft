export default function GenBar({ generating, hasResults, onGenerate, onReset }) {
  return (
    <div className="gen-bar">
      <button className="btn-secondary" onClick={onReset} disabled={generating}>
        🔄 Reset
      </button>
      <button className="btn-primary" onClick={onGenerate} disabled={generating}>
        {generating
          ? <><span className="spin">⚙️</span> Generating…</>
          : hasResults ? '🔄 Regenerate Ads' : '✨ Generate Ad'}
      </button>
    </div>
  )
}
