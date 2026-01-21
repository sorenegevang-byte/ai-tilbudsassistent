"use client";

import { useState } from "react";

export default function Step3Page() {
  // Dummy AI-data – bliver erstattet med rigtig AI senere
  const [tasks, setTasks] = useState([
    { id: 1, text: "Nedrivning af eksisterende materialer" },
    { id: 2, text: "Opsætning af nye gipsvægge" },
    { id: 3, text: "Spartling og maling" },
    { id: 4, text: "Bortskaffelse og oprydning" },
  ]);

  const updateTask = (id: number, newText: string) => {
    setTasks(tasks.map(t => (t.id === id ? { ...t, text: newText } : t)));
  };

  const removeTask = (id: number) => {
    setTasks(tasks.filter(t => t.id !== id));
  };

  const addTask = () => {
    setTasks([...tasks, { id: Date.now(), text: "" }]);
  };

  return (
    <div className="min-h-screen bg-neutral-950 text-white p-8">
      <div className="max-w-3xl mx-auto space-y-8">

        <header>
          <h1 className="text-3xl font-bold">Step 3 – Tilpas forslag</h1>
          <p className="text-neutral-400 mt-1">
            Gennemgå og redigér de foreslåede arbejdsopgaver.
          </p>
        </header>

        {/* Liste af opgaver */}
        <div className="space-y-4">
          {tasks.map(task => (
            <div
              key={task.id}
              className="flex items-center gap-3 bg-neutral-900 rounded-md p-4"
            >
              <input
                type="text"
                value={task.text}
                onChange={e => updateTask(task.id, e.target.value)}
                className="flex-1 bg-neutral-800 px-3 py-2 rounded outline-none focus:ring-2 focus:ring-green-500"
              />

              <button
                onClick={() => removeTask(task.id)}
                className="px-3 py-2 bg-red-600 rounded hover:bg-red-700 text-sm"
              >
                Fjern
              </button>
            </div>
          ))}
        </div>

        {/* Tilføj ny post */}
        <button
          onClick={addTask}
          className="bg-green-600 hover:bg-green-700 text-black font-semibold px-5 py-3 rounded-md"
        >
          + Tilføj arbejdsopgave
        </button>

        {/* Næste knap */}
        <div className="pt-6">
          <a
            href="/new/step4"
            className="inline-block bg-green-600 hover:bg-green-700 transition text-black font-semibold px-6 py-3 rounded-md"
          >
            Næste →
          </a>
        </div>

      </div>
    </div>
  );
}
