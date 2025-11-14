export interface Task {
  id: number;
  title: string;
  status: "Pendiente" | "En progreso" | "Completada";
  owner: string;
  dueDate: string;
}
