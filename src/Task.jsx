import { useState } from "react"
export default function Task({ task, onSuccess }) {
    const [taskCode, setTaskCode] = useState("")
    const [taskMessage, setTaskMessage] = useState("")
    const [showHelp, setShowHelp] = useState(false)
    function runCode() {
        const isCorrect = task.check(taskCode)
        if (isCorrect) {
            setTaskMessage("✅ Tug'ri! +10 coins")
            onSuccess()
        } else {
            setTaskMessage("❌ Yana urunib kuring!")
        }
    }

    return (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
            <div className="bg-slate-900 border border-teal-500 rounded-2xl p-6 w-full max-w-xl">
                <h2 className="text-2xl font-bold text-teal-400">
                    💻 {task.title}
                </h2>
                <p className="text-white mt-3">
                    {task.description}
                </p>
                <textarea value={taskCode} onChange={(e) => setTaskCode(e.target.value)}
                    className="w-full h-40 bg-slate-950 text-green-400 border border-slate-700 rounded-xl p-4 mt-4 font-mono outline-none focus:border-teal-500"
                    placeholder="JavaScript kodingni yoz..." />
                <div className="flex items-center gap-3 mt-4 flex-wrap">
                    <button onClick={runCode} className="bg-teal-600 hover:bg-teal-500 text-white px-6 py-3 rounded-xl">Davom etish</button>
                    <button onClick={() => setShowHelp(!showHelp)} className="bg-slate-700 hover:bg-slate-600 text-white px-6 py-3 rounded-xl">{showHelp ? "Yordam kursatmaslik" : "Yordam kursatish"}</button>
                </div>

                {showHelp && (
                    <div className="mt-4 bg-slate-950 border border-teal-500/40 rounded-xl p-4">
                        <p className="text-teal-400 font-bold mb-2">💡Yordam</p>
                        <pre className="text-green-400 text-sm whitespace-pre-wrap font-mono">
                            {task.help || "Yordam kursatilmaydi."}
                        </pre>
                    </div>
                )}

                <p className="text-teal-400 mt-3">{taskMessage}</p>
            </div>
        </div>
    )
}
