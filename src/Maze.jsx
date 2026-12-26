import { useState, useEffect, useCallback } from 'react'
import robot from './assets/robot.png'
import done from './assets/done.png'
import { levels } from './level'
import Task from './Task'
import bg from './assets/bg.svg'

const moves = {
    KeyW: { x: 0, y: -1 },
    KeyA: { x: -1, y: 0 },
    KeyS: { x: 0, y: 1 },
    KeyD: { x: 1, y: 0 },
}

const padButtons = [
    { code: "KeyW", label: "▲", name: "Yuqoriga", place: "col-start-2" },
    { code: "KeyA", label: "◀", name: "Chapga", place: "col-start-1 row-start-2" },
    { code: "KeyS", label: "▼", name: "Pastga", place: "col-start-2 row-start-2" },
    { code: "KeyD", label: "▶", name: "O'ngga", place: "col-start-3 row-start-2" },
]

export default function Maze() {
    const [levelIndex, setLevelIndex] = useState(0)
    const [position, setPosition] = useState(levels[0].start)
    const [coins, setCoins] = useState(0)
    const [solvedTasks, setSolvedTasks] = useState([])
    const [activeTask, setActiveTask] = useState(null)
    const [gameOver, setGameOver] = useState(false)

    const level = levels[levelIndex]
    const columns = level.map[0].length
    const rows = level.map.length
    const isFinished = position.x === level.finish.x && position.y === level.finish.y
    const isLastLevel = levelIndex === levels.length - 1

    const move = useCallback((code) => {
        const step = moves[code]
        if (!step || isFinished || activeTask || gameOver) return

        const x = position.x + step.x
        const y = position.y + step.y
        const cell = level.map[y]?.[x]
        if (cell === undefined || cell === 1) return

        if (cell === 2) {
            const task = level.tasks?.find((item) => item.x === x && item.y === y)
            const id = `${levelIndex}-${x}-${y}`
            if (task && !solvedTasks.includes(id)) {
                setActiveTask({ ...task, id })
                return
            }
        }
        setPosition({ x, y })
    }, [level, levelIndex, position, isFinished, activeTask, gameOver, solvedTasks])

    useEffect(() => {
        const handleKeyDown = (e) => move(e.code)
        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [move])

    function solveTask() {
        setSolvedTasks((prev) => [...prev, activeTask.id])
        setCoins((prev) => prev + 10)
        setPosition({ x: activeTask.x, y: activeTask.y })
        setActiveTask(null)
    }

    function nextLevel() {
        if (isLastLevel) {
            setGameOver(true)
            return
        }
        setLevelIndex(levelIndex + 1)
        setPosition(levels[levelIndex + 1].start)
    }

    function restart() {
        setLevelIndex(0)
        setPosition(levels[0].start)
        setCoins(0)
        setSolvedTasks([])
        setGameOver(false)
    }

    if (gameOver) {
        return (
            <div className="min-h-dvh bg-slate-950 bg-cover bg-center flex flex-col items-center justify-center gap-4 p-4 text-center"
                style={{ backgroundImage: `url(${bg})` }}>
                <h1 className="text-3xl sm:text-4xl font-bold text-teal-400">🏆 O'yin tugadi!</h1>
                <p className="text-white">Siz {levels.length} ta levelni yakunladingiz. Coin: {coins}</p>
                <button onClick={restart} className="bg-teal-600 text-white px-8 py-3 rounded-xl">Qaytadan o'ynash</button>
            </div>
        )
    }

    return (
        <div className="min-h-dvh w-full bg-slate-950 bg-cover bg-center flex flex-col items-center px-3 py-4"
            style={{ backgroundImage: `url(${bg})` }}>
            <h1 className="text-cyan-300 text-2xl sm:text-3xl font-bold">Coding Maze</h1>
            <p className="text-white my-2">Level {levelIndex + 1}/{levels.length} | Coin: {coins}</p>

            {activeTask && (
                <Task key={activeTask.id} task={activeTask} onSuccess={solveTask} onClose={() => setActiveTask(null)} />
            )}

            {/* kenglik ekranga ham, balandlikka ham qarab tanlanadi */}
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
                    width: `min(100%, 50rem, max(18rem, calc((100dvh - 20rem) * ${columns / rows})))`,
                }}
                className="border-4 sm:border-8 rounded-xl border-teal-600 shadow-lg shadow-teal-500/30 overflow-hidden"
            >
                {level.map.map((row, rowIndex) => (
                    row.map((item, colIndex) => {
                        const hasRobot = position.x === colIndex && position.y === rowIndex
                        const isFinishCell = level.finish.x === colIndex && level.finish.y === rowIndex
                        return (
                            <div key={`${rowIndex}-${colIndex}`}
                                className={`aspect-square min-h-0 ${item === 1
                                    ? "bg-emerald-900 border border-emerald-500"
                                    : item === 2
                                        ? "bg-blue-500 border border-blue-400"
                                        : "bg-slate-900 border border-slate-800"
                                    }`}>
                                {hasRobot && <img src={robot} alt="Robot" className="w-full h-full object-contain" />}
                                {isFinishCell && !hasRobot && <img src={done} alt="Finish" className="w-full h-full object-contain" />}
                            </div>
                        )
                    })
                ))}
            </div>

            {isFinished ? (
                <div className="text-center mt-4">
                    <p className="text-teal-400 text-2xl font-bold">Level tugadi!</p>
                    <button onClick={nextLevel} className="bg-teal-600 text-white px-6 py-3 rounded-xl mt-3">
                        {isLastLevel ? "O'yinni yakunlash" : "Keyingi Level"}
                    </button>
                </div>
            ) : (
                <div className="grid grid-cols-3 gap-2 mt-4 select-none touch-manipulation">
                    {padButtons.map((button) => (
                        <button key={button.code} onClick={() => move(button.code)} aria-label={button.name}
                            className={`${button.place} w-14 h-14 bg-teal-600 active:bg-teal-400 text-white text-xl rounded-xl`}>
                            {button.label}
                        </button>
                    ))}
                </div>
            )}
            <p className="text-slate-400 text-sm mt-2">W A S D yoki tugmalar bilan yur</p>
        </div>
    )
}