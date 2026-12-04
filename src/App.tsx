import { useEffect, useRef, useState } from 'react'
import Card from './components/Card'
import { useGame } from './utils/useGame'
import { useOrderGame } from './utils/useOrderGame'
import CONST from './utils/constants'
import PopUp from './components/PopUp'
import SettingsPopUp from './components/SettingsPopUp'
import OrderCard from './components/OrderCard'
import OrderFinishPopUp from './components/OrderFinishPopUp'

function optimizeSize2(width: number, height: number, num: number): number {
  let x = Math.min(width, height)
  for (x = Math.max(width, height); x > 0; x--) {
    const numRow = Math.floor(height / x)
    const numCol = Math.floor(width / x)
    if (numRow * numCol > num) {
      break
    }
  }
  return x - 20
}

function getLevel(defaultLevel = CONST.DEFAULT_LEVEL) {
  const queryParams = new URLSearchParams(window.location.search)
  const lvlString = queryParams.get(CONST.LVL_STRING)
  const lvl = parseInt(lvlString || String(defaultLevel)) || defaultLevel
  return CONST.LEVELS.includes(lvl) ? lvl : defaultLevel
}

function setLevel(lvl: number) {
  const params = new URLSearchParams(window.location.search);
  params.set(CONST.LVL_STRING, lvl + '')
  const newUrl = `${window.location.pathname}?${params.toString()}`;
  window.history.pushState({}, '', newUrl)
}

function PairsPage() {
  const { state, isFinished, start, handleOpen, isOpen, isSolved, moves } = useGame()
  const [lvl, setLvl] = useState(getLevel())
  const [size, setSize] = useState(1)
  const containerDiv = useRef(null)
  const [showSettingsPopup, setShowSettingsPopup] = useState(false)
  const [showFinishPopup, setShowFinishPopup] = useState(false)
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    start(lvl)
  }, [])

  useEffect(() => {
    const container = containerDiv.current

    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width } = entry.contentRect
        const windowHeight = window.innerHeight - 50
        const maxSize = optimizeSize2(width, windowHeight, state.length)
        setSize(maxSize)
      }
    })

    if (container) resizeObserver.observe(container)

    // Cleanup
    return () => {
      if (container) resizeObserver.unobserve(container)
    }
  }, [state.length])

  useEffect(() => {
    if (state.length > 0 && isFinished) {
      setShowFinishPopup(true)
    }
  }, [isFinished, state.length])

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  function restart(lvl: number) {
    start(lvl)
    setLvl(lvl)
    setLevel(lvl)
    setShowSettingsPopup(false)
    setShowFinishPopup(false)
  }

  return (
    <div className="min-h-screen flex flex-col">
      <div className="flex w-full justify-end p-3 sm:p-4">
        <button
          type="button"
          onClick={() => setShowSettingsPopup(true)}
          aria-label="Open game settings"
          className="rounded-full p-2 text-gray-700 transition-colors hover:bg-gray-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.3 2.8h3.4l.5 2.2a7.8 7.8 0 0 1 1.7 1l2.2-.8 1.7 3-1.7 1.5c.1.4.1.9.1 1.3s0 .9-.1 1.3l1.7 1.5-1.7 3-2.2-.8a7.8 7.8 0 0 1-1.7 1l-.5 2.2h-3.4l-.5-2.2a7.8 7.8 0 0 1-1.7-1l-2.2.8-1.7-3 1.7-1.5a7.8 7.8 0 0 1-.1-1.3c0-.4 0-.9.1-1.3L4.2 8.2l1.7-3 2.2.8a7.8 7.8 0 0 1 1.7-1l.5-2.2Z" />
            <circle cx="12" cy="11" r="2.7" />
          </svg>
        </button>
      </div>

      {!isOnline && (
        <div className="w-full bg-yellow-100 text-yellow-800 px-4 py-2 text-center">
          You are currently offline. The game will continue to work, but some features may be limited.
        </div>
      )}

      {/* Game Grid */}
      <div
        ref={containerDiv}
        className='flex flex-wrap pt-4 pb-12 mx-auto justify-around align-top overflow-visible'
      >
        {state.map((cell) => (
          <Card
            key={`${cell.idx}--${cell.val}`}
            isOpen={isOpen(cell.idx)}
            isSolved={isSolved(cell.idx)}
            onFlip={() => handleOpen(cell.idx)}
            content={cell.val}
            size={size}
          />
        ))}
      </div>

      <PopUp
        key={`${lvl}-${isFinished}`}
        onRestart={restart}
        isOpen={showFinishPopup}
        lvl={lvl}
        moves={moves}
      />

      <SettingsPopUp
        isOpen={showSettingsPopup}
        lvl={lvl}
        onClose={() => setShowSettingsPopup(false)}
        onRestart={restart}
      />
    </div>
  )
}

function OrderPage() {
  const { state, isFinished, start, handleOpen, isOpen } = useOrderGame()
  const [lvl, setLvl] = useState(getLevel(CONST.DEFAULT_ORDER_LEVEL))
  const [size, setSize] = useState(1)
  const containerDiv = useRef(null)
  const [showSettingsPopup, setShowSettingsPopup] = useState(false)
  const [showFinishPopup, setShowFinishPopup] = useState(false)
  const [isOnline, setIsOnline] = useState(navigator.onLine)

  useEffect(() => {
    start(lvl)
  }, [])

  useEffect(() => {
    const container = containerDiv.current
    const resizeObserver = new ResizeObserver((entries) => {
      for (const entry of entries) {
        const { width } = entry.contentRect
        const windowHeight = window.innerHeight - 50
        setSize(optimizeSize2(width, windowHeight, state.length))
      }
    })

    if (container) resizeObserver.observe(container)

    return () => {
      if (container) resizeObserver.unobserve(container)
    }
  }, [state.length])

  useEffect(() => {
    if (isFinished) setShowFinishPopup(true)
  }, [isFinished])

  useEffect(() => {
    const handleOnline = () => setIsOnline(true)
    const handleOffline = () => setIsOnline(false)

    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
    }
  }, [])

  function restart(level: number) {
    start(level)
    setLvl(level)
    setLevel(level)
    setShowSettingsPopup(false)
    setShowFinishPopup(false)
  }

  return (
    <div className="flex min-h-screen flex-col">
      <div className="flex w-full justify-end p-3 sm:p-4">
        <button
          type="button"
          onClick={() => setShowSettingsPopup(true)}
          aria-label="Open game settings"
          className="rounded-full p-2 text-gray-700 transition-colors hover:bg-gray-100"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            className="h-7 w-7"
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.3 2.8h3.4l.5 2.2a7.8 7.8 0 0 1 1.7 1l2.2-.8 1.7 3-1.7 1.5c.1.4.1.9.1 1.3s0 .9-.1 1.3l1.7 1.5-1.7 3-2.2-.8a7.8 7.8 0 0 1-1.7 1l-.5 2.2h-3.4l-.5-2.2a7.8 7.8 0 0 1-1.7-1l-2.2.8-1.7-3 1.7-1.5a7.8 7.8 0 0 1-.1-1.3c0-.4 0-.9.1-1.3L4.2 8.2l1.7-3 2.2.8a7.8 7.8 0 0 1 1.7-1l.5-2.2Z" />
            <circle cx="12" cy="11" r="2.7" />
          </svg>
        </button>
      </div>

      {!isOnline && (
        <div className="w-full bg-yellow-100 px-4 py-2 text-center text-yellow-800">
          You are currently offline. The game will continue to work, but some features may be limited.
        </div>
      )}

      <div
        ref={containerDiv}
        className="mx-auto flex flex-wrap justify-around overflow-visible pb-12 pt-4 align-top"
      >
        {state.map((card, index) => (
          <OrderCard
            key={card.value}
            content={card.value}
            isOpen={isOpen(index)}
            onFlip={() => handleOpen(index)}
            size={size}
          />
        ))}
      </div>

      <OrderFinishPopUp
        isOpen={showFinishPopup}
        lvl={lvl}
        onRestart={restart}
      />

      <SettingsPopUp
        isOpen={showSettingsPopup}
        lvl={lvl}
        onClose={() => setShowSettingsPopup(false)}
        onRestart={restart}
      />
    </div>
  )
}

function HomePage() {
  return (
    <main className="min-h-screen bg-gray-50 px-4 py-8 sm:px-6 sm:py-12">
      <div className="mx-auto max-w-3xl">
        <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl">Games</h1>
        <p className="mt-2 text-gray-600">Choose a game to play.</p>

        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          <a
            href="/pairs"
            className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-200 transition-shadow hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-gray-800">Pairs</h2>
            <p className="mt-2 text-gray-600">Match all pairs of cards.</p>
          </a>

          <a
            href="/order"
            className="rounded-2xl bg-white p-5 shadow-sm ring-1 ring-gray-200 transition-shadow hover:shadow-md"
          >
            <h2 className="text-xl font-semibold text-gray-800">Order</h2>
            <p className="mt-2 text-gray-600">Open the cards in numerical order.</p>
          </a>
        </div>
      </div>
    </main>
  )
}

function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'

  if (path === '/pairs') return <PairsPage />
  if (path === '/order') return <OrderPage />
  return <HomePage />
}

export default App
