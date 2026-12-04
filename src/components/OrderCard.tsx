import ReactCardFlip from 'react-card-flip'
import background from '../assets/background.png'

type OrderCardProps = {
  content: number
  isOpen: boolean
  onFlip: () => void
  size: number
}

function OrderCard({ content, isOpen, onFlip, size }: OrderCardProps) {
  return (
    <div onClick={onFlip}>
      <ReactCardFlip
        isFlipped={isOpen}
        containerClassName="min-w-20 min-h-20 cursor-pointer p-1"
        containerStyle={{ width: size, height: size }}
      >
        <div className="absolute flex h-full w-full items-center justify-center rounded-lg border-2">
          <img style={{ maxWidth: '40%' }} src={background} alt="background" />
        </div>
        <div className="absolute flex h-full w-full items-center justify-center rounded-lg border-2 bg-white">
          <span className="text-3xl font-bold text-gray-800 sm:text-4xl">{content}</span>
        </div>
      </ReactCardFlip>
    </div>
  )
}

export default OrderCard
