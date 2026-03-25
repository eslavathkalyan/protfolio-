import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'

export const CustomCursor = () => {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current

    const handleMouseMove = (e) => {
      if (cursor && follower) {
        cursor.style.left = e.clientX - 10 + 'px'
        cursor.style.top = e.clientY - 10 + 'px'
        
        setTimeout(() => {
          follower.style.left = e.clientX - 20 + 'px'
          follower.style.top = e.clientY - 20 + 'px'
        }, 100)
      }
    }

    const handleMouseDown = () => {
      if (cursor) {
        cursor.style.transform = 'scale(0.8)'
      }
    }

    const handleMouseUp = () => {
      if (cursor) {
        cursor.style.transform = 'scale(1)'
      }
    }

    const handleMouseEnterLink = () => {
      if (cursor) {
        cursor.style.transform = 'scale(1.5)'
        cursor.style.backgroundColor = 'rgba(0, 212, 255, 0.3)'
      }
    }

    const handleMouseLeaveLink = () => {
      if (cursor) {
        cursor.style.transform = 'scale(1)'
        cursor.style.backgroundColor = 'transparent'
      }
    }

    window.addEventListener('mousemove', handleMouseMove)
    window.addEventListener('mousedown', handleMouseDown)
    window.addEventListener('mouseup', handleMouseUp)

    const links = document.querySelectorAll('a, button, [role="button"]')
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
      <div ref={cursorRef} className="custom-cursor" />
      <div ref={followerRef} className="cursor-follower" />
    </>
  )
}
