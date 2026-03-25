import { useScrollProgress } from '../hooks/useScrollProgress'

export const ScrollProgress = () => {
  const progress = useScrollProgress()

  return (
    <div 
      className="scroll-progress"
      style={{ width: `${progress}%` }}
    />
  )
}
