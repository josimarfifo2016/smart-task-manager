import { useState } from "react";
import AddTasks from "./assets/componets/AddTasks";
import Tasks from "./assets/componets/Tasks";
import {v4} from "uuid"

function App() {
  const [tasks, setTasks] = useState([
    {
      id: 1,
      title: "Estudar React",
      description: "Estudar o framework React",
      isCompleted: false,
    },
    {
      id: 2,
      title: "Estudar JavaScript",
      description: "Estudar a linguagem JavaScript",
      isCompleted: false,
    },
    {
      id: 3,
      title: "Estudar Java",
      description: "Estudar a linguagem Java",
      isCompleted: false,
    },
  ]);

  // ✔️ MARCAR COMO CONCLUÍDA
  function onTaskClick(taskId) {
    const newTasks = tasks.map((task) =>
      task.id === taskId
        ? { ...task, isCompleted: !task.isCompleted }
        : task
    );
    setTasks(newTasks);
  }

  // ✔️ ADICIONAR TAREFA
  function onAddTaskSubmit(title, description) {
    const newTask = {
      id:v4 (),
      title,
      description,
      isCompleted: false,
    };

    setTasks([...tasks, newTask]);
  }

  // ✔️ DELETAR TAREFA
  function onDeleteClick(taskId) {
    const newTasks = tasks.filter((task) => task.id !== taskId);
    setTasks(newTasks);
  }

  return (
    <div className="w-screen h-screen bg-slate-500 flex justify-center p-6">
      <div className="w-[500px] space-y-4 flex flex-col">
        <h1 className="text-3xl font-bold text-center text-white">
          Gerenciador de tarefas
        </h1>

        <AddTasks onAddTaskSubmit={onAddTaskSubmit} />

        <Tasks
          tasks={tasks}
          onTaskClick={onTaskClick}
          onDeleteClick={onDeleteClick}
        />
      </div>
    </div>
  );
}

export default App;

