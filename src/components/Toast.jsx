export default function Toast({ msg, icon }) {
  return (
    <div className="toast">
      <span>{icon}</span>
      <span>{msg}</span>
    </div>
  )
}
