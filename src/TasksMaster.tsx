import type { Task } from './Task';
import { TaskPreview } from './TaskPreview';

export interface TasksMasterProps {
    tasks: Task[];
    onValidate: (task: Task) => void;
}

export function TasksMaster({ tasks, onValidate }: TasksMasterProps) {
    return (
        <>
            <h1>ToDo List</h1>
            <p>Nombre de tâches : {tasks.length}</p>
            <ul>
                {tasks.map(task => (
                    <TaskPreview key={task.id} task={task} onValidate={onValidate} />     
                ))}
            </ul>
        </>
    );
}