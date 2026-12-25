import React, { useState } from 'react'
import robot from './assets/robot.png'
import done from './assets/done.png'
import { levels } from './level'
export default function Maze() {

    const [levelIndex, setLevelIndex] = useState(0)
    return (

        <div className="bg-slate-950 w-full h-full pt-10">
            <div
                style={{
                    display: "grid",
                    gridTemplateColumns: `repeat(${levels[levelIndex].map[0].length}, minmax(0, 1fr))`
                }}
                className="w-200 border-8 rounded-2xl border-teal-600 shadow-lg shadow-teal-500/30 ms-60"
            >
                {levels[levelIndex].map.map((row, rowIndex) => (
                    row.map((item, colIndex) => (
                        <div
                            key={`${rowIndex}-${colIndex}`}
                            className={`aspect-square ${item === 1
                                ? "bg-emerald-900 border border-emerald-500"
                                : item === 2
                                    ? "bg-blue-500 border border-blue-400"
                                    : "bg-slate-900 border border-slate-800"
                                }`}
                        >
                            {rowIndex === levels[levelIndex].start.y &&
                                colIndex === levels[levelIndex].start.x && (
                                    <img src={robot} className="w-full h-full" />
                                )}

                            {rowIndex === levels[levelIndex].finish.y &&
                                colIndex === levels[levelIndex].finish.x && (
                                    <img src={done} className="w-full h-full" />
                                )}
                        </div>
                    ))
                ))}
            </div>


            <button onClick={() => setLevelIndex((prev) => (prev + 1) % levels.length)} className="bg-teal-600 text-white px-6 py-3 rounded-xl mt-5">Next Level</button>

        </div>


    )
}
