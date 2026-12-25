import React, { useState } from 'react'

export default function Login({ onLogin }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const cleanName = name.trim();
    if (cleanName.length < 3) {
      setError("Ism kamida 3 ta harf bo'lsin");
      return;
    }
    onLogin(cleanName);
  }

  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-slate-900 border border-teal-600 rounded-2xl p-8"
      >
        <h1 className="text-3xl font-bold text-teal-400 text-center">
          Code Maze
        </h1>
        <label htmlFor="name" className="block text-slate-300 mt-6 mb-2">
          Ismingiz
        </label>
        <input
          id="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          maxLength={20}
          className="w-full bg-slate-800 text-white rounded-xl px-4 py-3"
        />
        {error && <p className="text-red-400 mt-2">{error}</p>}
        <button
          type="submit"
          className="w-full bg-teal-600 text-white rounded-xl py-3 mt-6"
        >
          Kirish
        </button>
      </form>
    </div>
  );
}
