import { useNavigate } from 'react-router-dom'

interface IBackButtonProps {
  onClick?: () => void
  className?: string
}

export const BackButton = ({ onClick, className }: IBackButtonProps) => {
  const navigate = useNavigate()

  const handleClick = () => {
    if (onClick) {
      onClick()
    } else {
      navigate(-1)
    }
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`group inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900 ${className || ''}`}
    >
      <svg
        className="h-5 w-5 transition-transform group-hover:-translate-x-1"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M15 19l-7-7 7-7"
        />
      </svg>
      <span>Atrás</span>
    </button>
  )
}
