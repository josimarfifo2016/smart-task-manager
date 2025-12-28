import { useState } from "react";

function AddTasks({ onAddTaskSubmit }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  console.log(title, description)
  function handleSubmit() {
    if (!title.trim() || !description.trim()) return;

    onAddTaskSubmit(title, description);
    setTitle("");
    setDescription("");
  }

  return (
    <div className="flex flex-col shadow rounded-md bg-slate-200 space-y-4 p-6">
      <input
        type="text"
        placeholder="Digite o título da tarefa"
        className="border outline-slate-400 border-slate-300 px-4 py-2 rounded-md"
        value={title}
        onChange={(event) => setTitle(event.target.value)}
      />

      <input
        type="text"
        placeholder="Descrição da tarefa"
        className="border outline-slate-400 border-slate-300 px-4 py-2 rounded-md"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
      />

      <button
        onClick={()=>{ 
            if (!title.trim || !description.trim) {return;}
            onAddTaskSubmit(title, description);
            setTitle("")
            setDescription("")
            return alert ("Prencha os campos!")

        }}
        className="bg-slate-500 text-white px-4 py-2 rounded-md font-medium"
      >
        Adicionar
      </button>
    </div>
  );
}

export default AddTasks;
