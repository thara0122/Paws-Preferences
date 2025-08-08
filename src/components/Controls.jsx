import React from 'react'

export default function Controls({ onLike, onNope, onUndo }) {
  return (
    <div className="controls" role="group" aria-label="Controls">
      <button className="btn nope" onClick={onNope} title="Nope">✖️</button>
      <button className="btn undo" onClick={onUndo} title="Undo">↶</button>
      <button className="btn like" onClick={onLike} title="Like">❤️</button>
    </div>
  )
}
