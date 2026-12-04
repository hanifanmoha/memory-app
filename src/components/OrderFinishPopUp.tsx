import congrats from '../assets/new-product.png'

type OrderFinishPopUpProps = {
  isOpen: boolean
  lvl: number
  onRestart: (lvl: number) => void
}

function OrderFinishPopUp({ isOpen, lvl, onRestart }: OrderFinishPopUpProps) {
  if (!isOpen) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/95 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-lg">
        <div className="flex flex-col items-center text-center">
          <img className="mb-6 h-24 w-24" src={congrats} alt="congratulations" />
          <h2 className="mb-8 text-lg text-gray-600">Yeay, you finished this level!</h2>
          <button
            type="button"
            onClick={() => onRestart(lvl)}
            className="w-full rounded-xl bg-[#15803d] px-4 py-4 text-lg font-medium text-white transition-colors hover:bg-[#166534]"
          >
            Restart this level
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderFinishPopUp
