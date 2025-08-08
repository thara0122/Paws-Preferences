import React from 'react'
import { motion } from 'framer-motion'

export default function Card({ cat, onSwipe, index }) {
  // card: {url}
  return (
    <motion.div
      className="card"
      style={{ zIndex: 1000 - index, backgroundImage: `url('${cat.url}')` }}
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={(e, info) => {
        const offset = info.offset.x
        const velocity = info.velocity.x
        const threshold = 120
        if (Math.abs(offset) > threshold || Math.abs(velocity) > 800) {
          const dir = offset > 0 ? 'like' : 'nope'
          onSwipe(dir)
        } else {
          // let spring back
        }
      }}
      whileDrag={{ rotate: 8 }}
      initial={{ scale: 1, opacity: 1 }}
      animate={{ scale: 1, opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <div className="badge like">LIKE</div>
      <div className="badge nope">NOPE</div>
      <div className="meta">
        <div>Cat</div>
        <div style={{fontSize:12, opacity:0.9}}>from Cataas</div>
      </div>
    </motion.div>
  )
}
