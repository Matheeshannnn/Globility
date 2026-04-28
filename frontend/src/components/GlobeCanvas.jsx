import { useRef } from 'react'
import { useGlobe } from '../hooks/useGlobe'

export default function GlobeCanvas({ onCountryClick, selectedMarker }) {
  const canvasRef = useRef(null)
  const { addMarker } = useGlobe(canvasRef, (coords) => {
    onCountryClick(coords)
  })

  return (
    <canvas
      ref={canvasRef}
      style={{
        width: '100%',
        height: '100%',
        display: 'block',
        cursor: 'grab',
      }}
      onMouseDown={(e) => e.currentTarget.style.cursor = 'grabbing'}
      onMouseUp={(e) => e.currentTarget.style.cursor = 'grab'}
    />
  )
}
