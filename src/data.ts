import type { Task } from "./Task";
import { v4 as uuidv4 } from 'uuid';

export const tasksCollection: Task[] = [
    {
        id : uuidv4(),
        content : "Installer VS Code, Bun et Git",
        createdAt : new Date(),
        status : "done",
        completedAt : new Date()
    },
    {
        id : uuidv4(),
        content : "ApprendreTypeScript",
        createdAt : new Date(),
        status : "doing"
    },
    {
        id : uuidv4(),
        content : "Apprendre React",
        createdAt : new Date(),
        status : "doing"
    },
    {
        id : uuidv4(),
        content : "Réaliser mon TD",
        createdAt : new Date(),
        status : "doing"
    },
    {
        id : uuidv4(),
        content : "Penser à saisir prénom et mon nom dans le fichier README.md",
        createdAt : new Date(),
        status : "todo"
    }
]
