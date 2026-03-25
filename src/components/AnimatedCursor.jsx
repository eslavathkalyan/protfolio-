import React, { useEffect, useRef, useState } from 'react'

export const AnimatedCursor = () => {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)
  const [position, setPosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY })
      
      if (cursorRef.current) {
        cursorRef.current.style.left = e.clientX - 10 + 'px'
        cursorRef.current.style.top = e.clientY - 10 + 'px'
      }
      
      if (followerRef.current) {
        followerRef.current.style.left = e.clientX - 20 + 'px'
        followerRef.current.style.top = e.clientY - 20 + 'px'
      }
    }

    const handleMouseDown = () => setIsClicking(true)
    const handleMouseUp = () => setIsClicking(false)

    const handleMouseEnterLink = () => setIsHovering(true)
    const handleMouseLeaveLink = () => setIsHovering(false)

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    const links = document.querySelectorAll('a, button, [role="button"], input, textarea')
    links.forEach(link => {
      link.addEventListener('mouseenter', handleMouseEnterLink)
      link.addEventListener('mouseleave', handleMouseLeaveLink)
    })

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      window.removeEventListener('mousedown', handleMouseDown)
      window.removeEventListener('mouseup', handleMouseUp)
      links.forEach(link => {
        link.removeEventListener('mouseenter', handleMouseEnterLink)
        link.removeEventListener('mouseleave', handleMouseLeaveLink)
      })
    }
  }, [])

  return (
    <>
      {/* Main cursor */}
      <div
        ref={cursorRef}
        className="fixed w-5 h-5 pointer-events-none z-50 mix-blend-difference transition-transform duration-100"
        style={{
          border: '2px solid #00d4ff',
          borderRadius: '50%',
          transform: `scale(${isClicking ? 0.8 : isHovering ? 1.5 : 1})`,
          transition: 'transform 0.1s ease, border-color 0.3s ease',
          backgroundColor: isHovering ? 'rgba(0, 212, 255, 0.1)' : 'transparent'
        }}
      />

      {/* Follower cursor */}
      <div
        ref={followerRef}
        className="fixed w-10 h-10 pointer-events-none z-40 transition-opacity duration-300"
        style={{
          borderRadius: '50%',
          backgroundColor: 'rgba(0, 212, 255, 0.1)',
          border: '1px solid rgba(0, 212, 255, 0.3)',
          transform: `scale(${isHovering ? 1.2 : 1})`,
          opacity: isHovering ? 0.8 : 0.5
        }}
      />

      {/* Trail effect */}
      {[...Array(5)].map((_, i) => (
        <div
          key={i}
          className="fixed w-2 h-2 pointer-events-none z-30"
          style={{
            borderRadius: '50%',
            backgroundColor: `rgba(0, 212, 255, ${0.3 - i * 0.05})`,
            left: position.x - 4 + 'px',
            top: position.y - 4 + 'px',
            transform: `scale(${1 - i * 0.1})`,
            opacity: isHovering ? 0.8 : 0.4,
            transition: `all ${0.1 + i * 0.05}s ease`,
            animation: `pulse ${2 + i * 0.2}s infinite`
          }}
        />
      ))}
    </>
  )
}
