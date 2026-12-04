import { useMemo, useRef, useState } from 'react'

type OrderCardState = {
  value: number
  isSolved: boolean
}

function shuffle<T>(values: T[]) {
  return [...values].sort(() => Math.random() - 0.5)
}

export function useOrderGame() {
  const [state, setState] = useState<OrderCardState[]>([])
  const [previewIndex, setPreviewIndex] = useState<number | null>(null)
  const resetTimer = useRef<number | null>(null)

  function start(level: number) {
    if (resetTimer.current !== null) {
      window.clearTimeout(resetTimer.current)
    }

    setState(shuffle(Array.from({ length: level }, (_, index) => ({
      value: index + 1,
      isSolved: false,
    }))))
    setPreviewIndex(null)
  }

  function handleOpen(index: number) {
    if (previewIndex !== null || state[index]?.isSolved) return

    const nextValue = state.filter((card) => card.isSolved).length + 1
    if (state[index].value === nextValue) {
      setState((currentState) => currentState.map((card, cardIndex) => (
        cardIndex === index ? { ...card, isSolved: true } : card
      )))
      return
    }

    setPreviewIndex(index)
    resetTimer.current = window.setTimeout(() => {
      setState((currentState) => currentState.map((card) => ({ ...card, isSolved: false })))
      setPreviewIndex(null)
      resetTimer.current = null
    }, 800)
  }

  const isFinished = useMemo(
    () => state.length > 0 && state.every((card) => card.isSolved),
    [state],
  )

  return {
    state,
    isFinished,
    start,
    handleOpen,
    isOpen: (index: number) => state[index]?.isSolved || previewIndex === index,
  }
}
