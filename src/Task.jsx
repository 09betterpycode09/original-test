import { useState } from "react"
export default function Task({ task, onSuccess }) {
    const [taskCode, setTaskCode] = useState("")
    const [taskMessage, setTaskMessage] = useState("")

    function runCode() {
        const isCorrect = task.check(taskCode)
        if (isCorrect) {
            setTaskMessage("✅ Correct! +10 coins")
            onSuccess()
        } else {
            setTaskMessage("❌ Try again!")
        }
    }

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
            <div className="bg-slate-900 border border-teal-500 rounded-2xl p-6 w-300">
                <h2 className="text-2xl font-bold text-teal-400">
                    💻 {task.title}
                </h2>

                <p className="text-white mt-3">
                    {task.description}
                </p>

                <textarea
                    value={taskCode}
                    onChange={(e) => setTaskCode(e.target.value)}
                    className="w-full h-40 bg-slate-950 text-green-400 border border-slate-700 rounded-xl p-4 mt-4 font-mono"
                    placeholder="JavaScript kodingni yoz..." />

                <p className="text-teal-400 mt-3">
                    {taskMessage}
                </p>

                <button
                    onClick={runCode}
                    className="bg-teal-600 text-white px-6 py-3 rounded-xl mt-4">
                    Run Code
                </button>

            </div>
        </div>
    )
}
