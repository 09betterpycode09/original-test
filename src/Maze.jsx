import { useState, useEffect } from 'react'
import robot from './assets/robot.png'
import done from './assets/done.png'
import { levels } from './level'

const moves = {
    KeyW: { x: 0, y: -1 },
    KeyA: { x: -1, y: 0 },
    KeyS: { x: 0, y: 1 },
    KeyD: { x: 1, y: 0 },
}

export default function Maze() {
    const [levelIndex, setLevelIndex] = useState(0)
    const [position, setPosition] = useState(levels[0].start)

    const level = levels[levelIndex]
    const isFinished = position.x === level.finish.x && position.y === level.finish.y

    useEffect(() => {
        function handleKeyDown(e) {
            const move = moves[e.code]
            if (!move || isFinished) return

            setPosition((prev) => {
                const x = prev.x + move.x
                const y = prev.y + move.y
                const cell = level.map[y]?.[x]

                // xaritadan tashqari yoki devor bo'lsa, yurmaydi
                if (cell === undefined || cell === 1) return prev

                return { x, y }
            })
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [level, isFinished])

    function changeLevel() {
        const nextIndex = (levelIndex + 1) % levels.length
        setLevelIndex(nextIndex)
        setPosition(levels[nextIndex].start)
    }

    return (
        <div className="bg-slate-950 w-full min-h-screen pt-10">
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${level.map[0].length}, minmax(0, 1fr))`
                }}
                className="w-200 border-8 rounded-2xl border-teal-600 shadow-lg shadow-teal-500/30 ms-60"
            >
                {level.map.map((row, rowIndex) => (
                    row.map((item, colIndex) => {
                        const hasRobot = position.x === colIndex && position.y === rowIndex
                        const isFinishCell = level.finish.x === colIndex && level.finish.y === rowIndex

                        return (
                            <div
                                key={`${rowIndex}-${colIndex}`}
                                className={`aspect-square ${item === 1
                                    ? "bg-emerald-900 border border-emerald-500"
                                    : item === 2
                                        ? "bg-blue-500 border border-blue-400"
                                        : "bg-slate-900 border border-slate-800"
                                    }`}
                            >
                                {hasRobot && <img src={robot} alt="Robot" className="w-full h-full" />}
                                {isFinishCell && !hasRobot && <img src={done} alt="Finish" className="w-full h-full" />}
                            </div>
                        )
                    })
                ))}
            </div>

            {isFinished && <p className="text-teal-400 text-2xl font-bold ms-60 mt-5">Level tugadi!</p>}

            <button onClick={changeLevel} className="bg-teal-600 text-white px-6 py-3 rounded-xl mt-5 ms-60">
                Next Level
            </button>
        </div>
    )
}