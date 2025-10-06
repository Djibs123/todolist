import './App.css';
import { tasksCollection } from "./data";
import { useState } from "react";
import type { Task, TaskStatus } from './Task';
import { TasksMaster } from './TasksMaster';

function App() {
  const [tasks, setTasks] = useState<Task[]>(tasksCollection);
  
  function addNewTask(content: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      content: content,
      createdAt: new Date(),
      status: "todo"
    };
    setTasks(prev => [newTask, ...prev]);
  }
  
  function handleCLick() {
    const content = prompt("Entrez le contenu de la nouvelle tâche");
    if (!content) {
      alert("Le contenu ne peut pas être vide");
      return;
    } else {
      addNewTask(content);
    }
  }

  function OnClickValide(task: Task){
    const updatedTasks = tasks.map(t => {
      if (t.id === task.id) {
        return { ...t, completedAt: new Date(), status: "done" as TaskStatus };
      } else {
        return t;
      }
    });
    setTasks(updatedTasks);
  }
  
  return (
    <>
      <TasksMaster tasks={tasks} onValidate={OnClickValide} />
      <button onClick={handleCLick}>Nouvelle Tâche</button>
    </>
  )
}


export default App;