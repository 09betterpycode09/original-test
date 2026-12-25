import { useState, useEffect } from 'react'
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

export default function Maze() {
    const [levelIndex, setLevelIndex] = useState(0)
    const [position, setPosition] = useState(levels[0].start)
    const [pendingPosition, setPendingPosition] = useState(null)
    const [coins, setCoins] = useState(0)
    const [solvedTasks, setSolvedTasks] = useState([])
    const [activeTask, setActiveTask] = useState(null)


    const level = levels[levelIndex]
    const isFinished = position.x === level.finish.x && position.y === level.finish.y

    useEffect(() => {
        function handleKeyDown(e) {
            const move = moves[e.code]
            if (!move || isFinished || activeTask) return
            const x = position.x + move.x
            const y = position.y + move.y
            const cell = level.map[y]?.[x]
            if (cell === undefined || cell === 1) return
            if (cell === 2) {
                const task = level.tasks?.find(
                    (item) => item.x === x && item.y === y
                )
                if (task) {
                    const taskId = `${levelIndex}-${x}-${y}`
                    if (!solvedTasks.includes(taskId)) {
                        setActiveTask({ ...task, id: taskId })
                        setPendingPosition({ x, y })
                        return
                    }
                }
            }
            setPosition({ x, y })
        }

        window.addEventListener("keydown", handleKeyDown)
        return () => window.removeEventListener("keydown", handleKeyDown)
    }, [level, isFinished, position, activeTask, solvedTasks, levelIndex])

    function changeLevel() {
        const nextIndex = (levelIndex + 1) % levels.length
        setLevelIndex(nextIndex)
        setPosition(levels[nextIndex].start)
    }

    return (
        <div className="bg-slate-950 w-full min-h-screen pt-10 bg-no-repeat bg-cover"
            style={{ backgroundImage: `url(${bg})`, }}>
            <h1 className="text-[cyan] text-3xl font-bold text-center mb-5">Coding Maze</h1>
            <p className="text-white text-center mb-5">Level {levelIndex + 1} | Coin: {coins}</p>
            {activeTask && (

                <Task task={activeTask}
                    onSuccess={() => {
                        setSolvedTasks((prev) => [
                            ...prev,
                            activeTask.id
                        ])

                        setCoins((prev) => prev + 10)
                        setPosition(pendingPosition)
                        setPendingPosition(null)
                        setActiveTask(null)
                    }}
                />
            )}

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
                Keyingi Level
            </button>
            <p className="text-[gray] text-center mt-3">W A S D bilan yur</p>
        </div>
    )
}