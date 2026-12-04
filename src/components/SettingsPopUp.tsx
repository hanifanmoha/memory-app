import { useEffect, useState } from 'react'
import CONST from '../utils/constants'

type SettingsPopUpProps = {
    isOpen: boolean
    lvl: number
    onClose: () => void
    onRestart: (lvl: number) => void
}

function SettingsPopUp({ isOpen, lvl, onClose, onRestart }: SettingsPopUpProps) {
    const [selectedLevel, setSelectedLevel] = useState(lvl)

    useEffect(() => {
        if (isOpen) setSelectedLevel(lvl)
    }, [isOpen, lvl])

    if (!isOpen) return null

    const levelIndex = Math.max(0, CONST.LEVELS.indexOf(selectedLevel))
    const canDecrease = levelIndex > 0
    const canIncrease = levelIndex < CONST.LEVELS.length - 1

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 p-4"
            onClick={onClose}
        >
            <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="settings-title"
                className="w-full max-w-sm rounded-2xl bg-white p-6 shadow-xl"
                onClick={(event) => event.stopPropagation()}
            >
                <div className="flex items-center justify-between gap-4">
                    <h2 id="settings-title" className="text-xl font-semibold text-gray-800">
                        Game settings
                    </h2>
                    <button
                        type="button"
                        onClick={onClose}
                        aria-label="Close settings"
                        className="rounded-full p-2 text-2xl leading-none text-gray-500 hover:bg-gray-100"
                    >
                        &times;
                    </button>
                </div>

                <div className="mt-8">
                    <p className="text-center text-sm font-medium text-gray-600">Level</p>
                    <div className="mt-3 flex items-center justify-center gap-6">
                        <button
                            type="button"
                            onClick={() => setSelectedLevel(CONST.LEVELS[levelIndex - 1])}
                            disabled={!canDecrease}
                            aria-label="Decrease level"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-700 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            &minus;
                        </button>
                        <span className="min-w-16 text-center text-3xl font-bold text-gray-800">
                            {selectedLevel}
                        </span>
                        <button
                            type="button"
                            onClick={() => setSelectedLevel(CONST.LEVELS[levelIndex + 1])}
                            disabled={!canIncrease}
                            aria-label="Increase level"
                            className="flex h-11 w-11 items-center justify-center rounded-full bg-gray-100 text-2xl text-gray-700 transition-colors hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-40"
                        >
                            +
                        </button>
                    </div>
                </div>

                <div className="mt-8 flex flex-col gap-3">
                    <button
                        type="button"
                        onClick={() => onRestart(selectedLevel)}
                        className="w-full rounded-xl bg-[#15803d] px-4 py-3 text-lg font-medium text-white transition-colors hover:bg-[#166534]"
                    >
                        Restart level
                    </button>
                    <a
                        href="/"
                        className="block w-full rounded-xl bg-gray-200 px-4 py-3 text-center text-lg font-medium text-gray-700 transition-colors hover:bg-gray-300"
                    >
                        Back to dashboard
                    </a>
                </div>
            </div>
        </div>
    )
}

export default SettingsPopUp
