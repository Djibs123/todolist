import type { Task } from "./Task";

export interface TaskPreviewProps {
    task: Task;
    onValidate: (task: Task) => void;
}

export function TaskPreview({ task, onValidate }: TaskPreviewProps) {
    function emojiStatus(task: Task) {
        if (task.status === "todo") {
            return "⏳";
        } else if (task.status === "doing") {
            return "⌚";
        } else {
            return "✅";
        }
    }
    return (
        <li key={task.id}>
            {emojiStatus(task)} {task.content}
            <>
                <br />
                <small>Initiée le {task.createdAt.toLocaleString()}</small>
            </>
            {task.status !== "done" ? (
                <>
                    <br />
                    <button onClick={() => onValidate(task)}>Valider</button>
                </>
            ) : (
                <>
                    <br />
                    <small>Terminée le {task.completedAt?.toLocaleString()}</small>
                </>
            )}
        </li>
    );
}