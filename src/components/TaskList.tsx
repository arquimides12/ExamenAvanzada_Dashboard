import TaskCard from "./TaskCard";
import { Task } from "../types/Task";

export default function TaskList({ tasks }: { tasks: Task[] }) {
  return (
    <>
      {tasks.map((task) => (
        <TaskCard key={task.id} task={task} />
      ))}
    </>
  );
}
