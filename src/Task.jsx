import { useState } from "react"

// izohlar hisobga olinmaydi, telefon qo'yadigan qiyshiq qo'shtirnoqlar to'g'rilanadi
function cleanCode(code) {
    return code
        .replace(/[“”]/g, '"')
        .replace(/[‘’]/g, "'")
        .replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, "")
}

export default function Task({ task, onSuccess, onClose }) {
    const [taskCode, setTaskCode] = useState("")
    const [taskMessage, setTaskMessage] = useState("")
    const [showHelp, setShowHelp] = useState(false)

    function runCode() {
        if (task.check(cleanCode(taskCode))) {
            onSuccess()
        } else {
            setTaskMessage("❌ Yana urinib ko'ring!")
        }
    }

    return (
        <div className="fixed inset-0 bg-black/80 z-50 overflow-y-auto">
            <div className="min-h-full flex items-center justify-center p-3">
                <div role="dialog" aria-modal="true" aria-label={task.title}
                    className="bg-slate-900 border border-teal-500 rounded-2xl p-4 sm:p-6 w-full max-w-xl">
                    <h2 className="text-xl sm:text-2xl font-bold text-teal-400">💻 {task.title}</h2>
                    <p className="text-white mt-3">{task.description}</p>
                    <textarea value={taskCode} onChange={(e) => setTaskCode(e.target.value)}
                        autoCapitalize="off" autoCorrect="off" autoComplete="off" spellCheck={false}
                        aria-label="Kod"
                        className="w-full h-40 text-base bg-slate-950 text-green-400 border border-slate-700 rounded-xl p-3 mt-4 font-mono outline-none focus:border-teal-500"
                        placeholder="JavaScript kodingni yoz..." />
                    <div className="flex gap-2 mt-4 flex-wrap">
                        <button onClick={runCode} className="bg-teal-600 text-white px-5 py-3 rounded-xl">Davom etish</button>
                        <button onClick={() => setShowHelp(!showHelp)} className="bg-slate-700 text-white px-5 py-3 rounded-xl">
                            {showHelp ? "Yordamni yopish" : "Yordam"}
                        </button>
                        <button onClick={onClose} className="text-slate-400 underline px-3 py-3">Orqaga</button>
                    </div>
                    {showHelp && (
                        <pre className="mt-4 bg-slate-950 border border-teal-500/40 rounded-xl p-4 text-green-400 text-sm whitespace-pre-wrap font-mono">
                            {task.help}
                        </pre>
                    )}
                    <p role="status" className="text-red-400 mt-3">{taskMessage}</p>
                </div>
            </div>
        </div>
    )
}