import { useState, useEffect } from "react";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import CheckIcon from "@mui/icons-material/Check";
import CloseIcon from "@mui/icons-material/Close";

export default function List() {
  const [task, setTask] = useState("");
  const [tasks, setTasks] = useState(()=>{
    const saved = localStorage.getItem("tasks")

    return saved ? JSON.parse(saved) : [];

  });

  useEffect(()=>{
    localStorage.setItem("tasks" , JSON.stringify(tasks))
  },[tasks])

  const [editId, setEditId] = useState(null);
  const [update, setUpdate] = useState("");


  function addTask() {
    if (task.trim()) {
      setTasks((prev) => [
        ...prev,
        { id: Date.now(), task: task.trim(), done: false },
      ]);
      setTask("");
    }
  }

  function checkTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  }

  function deleteTask(id) {
    setTasks(tasks.filter((t) => t.id !== id));
  }

  function editTask(id) {
    setEditId(id);
  }

  function saveTask(id) {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, task: update } : t)));
    setEditId(null);
    setUpdate("");
  }

  function cancelTask() {
    setEditId(null);
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-200 via-emerald-300 to-emerald-700 p-10 flex flex-col items-center">
      <h1 className="text-4xl sm:text-6xl font-bold text-white drop-shadow-[0_0_5px_#000] mb-10">To-Do List</h1>
      <div className="bg-white/30 rounded-2xl shadow-xl w-full  w-[95%] sm:w-2xl p-8">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <input type="text" value={task} onChange={(e) => setTask(e.target.value)} placeholder="Scrie un task..."className="flex-1 px-5 py-3 rounded-xl bg-white/80 text-md sm:text-lg text-emerald-900 font-bold focus:outline-none focus:ring-4 focus:ring-emerald-300 placeholder-emerald-400 transition"/>
          <button onClick={addTask} className="px-6 py-3 bg-emerald-500 text-white font-semibold rounded-xl shadow hover:bg-emerald-600 active:scale-95 transition">Adaugă</button>
        </div>

        <div className="flex flex-col gap-4">
          {tasks.length === 0 && (
            <p className="text-center  text-lg font-bold text-white/80 italic">Niciun task adăugat încă ✨</p>
          )}

          {tasks.map((t) => (
            <div key={t.id} className={`flex justify-between items-center font-bold px-5 py-4 rounded-xl shadow-md transition-all duration-300 ${t.done
                  ? "bg-emerald-500/70 text-gray-100"
                  : "bg-emerald-300/70 text-white"
              }`}
            >
              {editId !== t.id ? (
                <>
                  <input type="checkbox" checked={t.done} onClick={()=>checkTask(t.id)} className="sm:w-6 w-4 sm:h-6 h-4 cursor-pointer accent-emerald-600"/>
                  <p className={`flex-1 px-4 text-xl break-words overflow-hidden ${t.done && "line-through text-gray-200"}`}>{t.task}</p>
                  <div className="flex gap-2 flex-col sm:flex-row">
                    <EditIcon onClick={() => editTask(t.id)} className="cursor-pointer !text-2xl sm:!text-3xl hover:text-yellow-200 transition"/>
                    <DeleteIcon onClick={() => deleteTask(t.id)}className="cursor-pointer  !text-2xl sm:!text-3xl hover:text-red-200 transition"/>
                  </div>
                </>
              ) : (
                <>
                  <input type="text" value={update} placeholder={t.task} onChange={(e) => setUpdate(e.target.value)} className="w-[90%] px-4 py-2 bg-white/80 text-emerald-900 rounded-xl focus:outline-none focus:ring-4 focus:ring-emerald-400 placeholder-emerald-400 transition mr-3"
                  />
                  <div className="flex gap-2">
                    <CheckIcon onClick={() => saveTask(t.id)} fontSize="large" className="cursor-pointer hover:text-green-200 transition"/>
                    <CloseIcon onClick={cancelTask} fontSize="large" className="cursor-pointer hover:text-red-200 transition"/>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
