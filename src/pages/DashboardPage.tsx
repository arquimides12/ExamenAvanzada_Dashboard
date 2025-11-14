import { useState } from "react";
import HeaderBar from "../components/HeaderBar";
import StatusFilter from "../components/StatusFilter";
import TaskList from "../components/TaskList";
import FooterBar from "../components/FooterBar";
import { Task } from "../types/Task";

export default function DashboardPage() {
  const [selectedStatus, setSelectedStatus] =
    useState<Task["status"]>("Pendiente");

  const tasks: Task[] = [
    {
      id: 1,
      title: "Actividad 1: Componentes básicos",
      status: "Pendiente",
      owner: "Anderson Campos",
      dueDate: "20/11/2025",
    },
    {
      id: 2,
      title: "Actividad 2: Props y Estados",
      status: "En progreso",
      owner: "Anderson Campos",
      dueDate: "22/11/2025",
    },
    {
      id: 3,
      title: "Proyecto Final",
      status: "Completada",
      owner: "Anderson Campos",
      dueDate: "30/11/2025",
    },
    {
    id: 4,
    title: "Actividad 3: Eventos y manejo de formularios",
    status: "Pendiente",
    owner: "Anderson Campos",
    dueDate: "25/11/2025",
  },
  {
    id: 5,
    title: "Actividad 4: Consumo de APIs",
    status: "En progreso",
    owner: "Anderson Campos",
    dueDate: "27/11/2025",
  },
  {
    id: 6,
    title: "Revisión de proyecto final",
    status: "Completada",
    owner: "Anderson Campos",
    dueDate: "01/12/2025",
  },
  ];

  const filteredTasks = tasks.filter((t) => t.status === selectedStatus);

  return (
  <>
    <HeaderBar user="Anderson Campos" />

    {/* Contenedor principal con buen padding */}
    <div style={{ padding: "30px 60px", flexGrow: 1 }}>
      <StatusFilter
        selected={selectedStatus}
        onChange={setSelectedStatus}
      />

      <TaskList tasks={filteredTasks} />
    </div>

    <FooterBar />
  </>
);

}
