import enter from './assets/kirish-bg.svg'
export default function Home({ name, onStart, onLogout }) {
  return (
    <div className="min-h-screen bg-slate-950 flex flex-col items-center justify-center gap-4 p-4 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${enter})` }}>
      <h1 className="text-3xl font-bold text-white">Salom, {name}!</h1>
      <p className="text-slate-400">Robotni finishga olib boring</p>
      <button onClick={onStart} className="bg-teal-600 text-white px-8 py-3 rounded-xl">O'yinni boshlash</button>
      <button onClick={onLogout} className="text-slate-400 underline">Chiqish</button>
    </div>
  );
}
