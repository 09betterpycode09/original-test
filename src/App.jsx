import React, { useState } from 'react'
import Login from "./Login";
import Home from "./Home";
import Maze from "./Maze";

export default function App() {
  const [name, setName] = useState(
    () => localStorage.getItem("playerName") || ""
  );
  const [started, setStarted] = useState(false);

  function login(newName) {
    localStorage.setItem("playerName", newName);
    setName(newName);
  }

  function logout() {
    localStorage.removeItem("playerName");
    setName("");
    setStarted(false);
  }

  if (!name) return <Login onLogin={login} />;
  if (!started)
    return (
      <Home name={name} onStart={() => setStarted(true)} onLogout={logout} />
    );
  return <Maze />;
}
