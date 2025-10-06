import './App.css';
import { tasksCollection } from "./data";
import { useState } from "react";
import type { Task, TaskStatus } from './Task';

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

  function emojiStatus(task: Task){
    if(task.status === "todo"){
      return "⏳"
    } else if (task.status === "doing"){
      return "⌚"
    } else {
      return "✅"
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
      <h1>ToDo List</h1>
      <p>Nombre de tâches : {tasks.length}</p>
      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            {emojiStatus(task)} {task.content}
            <>
              <br />
              <small>Initiée le {task.createdAt.toLocaleString()}</small>
            </>
            {task.status !== "done" ? (
              <>
                <br />
                <button onClick={() => OnClickValide(task)}>Valider</button>
              </>
            ) : 
            <>
              <br />
              <small>Terminée le {task.completedAt?.toLocaleString()}</small>
            </>}
          </li>
        ))}
      </ul>
      <button onClick={handleCLick}>Nouvelle Tâche</button>
    </>
  )
}


export default App;