import { useEffect, useCallback } from 'react'

export default function RippleEffect() {
  const handleClick = useCallback((e) => {
    const ripple = document.createElement('div')
    ripple.style.cssText = `
      position: fixed;
      border-radius: 50%;
      border: 1px solid rgba(90, 106, 120, 0.3);
      pointer-events: none;
      z-index: 9998;
      left: ${e.clientX}px;
      top: ${e.clientY}px;
      width: 0;
      height: 0;
      transform: translate(-50%, -50%);
      animation: ripple-out 1.8s ease-out forwards;
    `
    document.body.appendChild(ripple)
    setTimeout(() => ripple.remove(), 1800)
  }, [])

  useEffect(() => {
    const style = document.createElement('style')
    style.textContent = `
      @keyframes ripple-out {
        0% { width: 0; height: 0; opacity: 0.5; }
        100% { width: 300px; height: 300px; opacity: 0; }
      }
    `
    document.head.appendChild(style)
    window.addEventListener('click', handleClick)
    return () => {
      window.removeEventListener('click', handleClick)
      style.remove()
    }
  }, [handleClick])

  return null
}
