import React, { useState } from 'react'
import robot from './assets/robot.png'
import done from './assets/done.png'
import finish from './assets/finish.png'
export default function Maze() {
    const items = [
        [0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0],
        [0, 0, 1, 1, 1, 0, 0, 1, 1, 1, 1, 1],
        [1, 2, 1, 0, 1, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0],
        [1, 1, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0],
        [1, 0, 0, 1, 1, 0, 0, 1, 1, 0, 1, 1],
        [1, 0, 0, 0, 1, 0, 0, 0, 0, 2, 0, 0],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
    ]

    const item2 = [
        [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1],
        [0, 0, 0, 1, 1, 0, 1, 1, 0, 0, 1, 0],
        [1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0],
        [0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0],
        [1, 2, 1, 1, 1, 0, 1, 1, 0, 1, 0, 0],
        [0, 0, 0, 0, 0, 0, 0, 1, 0, 2, 0, 0],
        [1, 0, 1, 1, 0, 0, 0, 1, 1, 1, 0, 0],
        [1, 1, 1, 0, 0, 1, 1, 1, 0, 0, 0, 0]
    ]
    const item3 = [
        [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1],
        [0, 0, 0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 1, 0, 0],
        [1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 1, 0, 1, 0, 1],
        [0, 0, 0, 1, 1, 1, 1, 2, 1, 1, 1, 0, 0, 0, 1],
        [0, 0, 0, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 1],
        [1, 1, 1, 1, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 0],
        [0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
        [0, 1, 1, 0, 1, 1, 1, 0, 0, 1, 0, 0, 0, 0, 0],
        [0, 1, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1, 1, 1],
        [0, 1, 0, 1, 1, 0, 0, 0, 0, 0, 0, 2, 0, 0, 1],
        [0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 0, 1],
        [0, 1, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
        [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0],
    ]

    const item4 = [
        [0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 1],
        [0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1],
        [0, 0, 0, 0, 1, 1, 1, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1],
        [1, 1, 1, 0, 1, 0, 0, 0, 0, 1, 0, 2, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
        [0, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1],
        [0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 1, 1, 0, 1],
        [2, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 1],
        [0, 0, 0, 0, 0, 0, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1, 1, 1, 0, 1, 1, 1],
        [0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
        [1, 1, 0, 0, 0, 1, 0, 0, 1, 1, 1, 1, 0, 0, 0, 0, 0, 0, 1, 1, 0, 1],
        [0, 0, 0, 1, 1, 1, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 1, 0, 0, 1],
        [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0],
        [0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0],
        [0, 0, 0, 1, 0, 0, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 0, 0, 0],
    ]
    const levels = [items, item2, item3, item4]
    // const [levelIndex, setLevelIndex] = useState(0);
    // const level = levels[levelIndex];
    // const [robot, setRobot] = useState(level.start);
    // function nextLevel() {
    //     setLevelIndex(levelIndex + 1);
    //     setRobot(levels[levelIndex + 1].start);
    // }
    const [levelIndex, setLevelIndex] = useState(0)
    return (
        <div className="bg-slate-950 w-full h-full pt-10">
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${levels[levelIndex][0].length}, minmax(0, 1fr))`
                }} className="w-200 border-8 rounded-2xl border-teal-600 shadow-lg shadow-teal-500/30 ms-60">
                {levels[levelIndex].map((row, rowIndex) => (
                    row.map((item, colIndex) => (
                        <div key={`${rowIndex}-${colIndex}`} className={`aspect-square ${item === 1 ? "bg-emerald-900 border border-emerald-500" : item === 2 ? "bg-blue-500 border border-blue-400" : "bg-slate-900 border border-slate-800"}`}>
                            {rowIndex === 0 && colIndex === 0 && (<img src={robot} className="w-full h-full" />)}
                            {rowIndex === levels[levelIndex].length - 1 && colIndex === levels[levelIndex][0].length - 1 && (<img src={done} className="w-full h-full" />)}
                        </div>
                    ))
                ))}
            </div>


            <button onClick={() => setLevelIndex(levelIndex + 1)}
                disabled={levelIndex === levels.length - 1}
                className="bg-emerald-600 text-white p-3 rounded-xl mt-5">Next Level</button>

        </div>

    )
}
