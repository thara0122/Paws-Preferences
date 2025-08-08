import React from 'react'

export default function Summary({ liked, onRestart }) {
  return (
    <div className="summary" role="dialog" aria-modal="true">
      <h2>All done! 🐱</h2>
      <p>You liked {liked.length} {liked.length===1? 'cat' : 'cats'}.</p>
      <div className="summary-thumbs">
        {liked.length===0 ? <p>No liked cats — try again!</p> :
          liked.map((url, i) => <img key={i} src={url} alt={'Liked cat '+(i+1)} />)
        }
      </div>
      <div style={{marginTop:12}}>
        <button className="btn like" onClick={onRestart}>Restart</button>
      </div>
    </div>
  )
}
