import { Card, CardContent, CardHeader, Chip, Typography, Divider } from "@mui/material";
import type { ChipProps } from "@mui/material";
import { Task } from "../types/Task";

// Diccionario tipado correctamente para evitar errores de TypeScript
const statusColors: Record<Task["status"], ChipProps["color"]> = {
  Pendiente: "warning",
  "En progreso": "info",
  Completada: "success",
};

export default function TaskCard({ task }: { task: Task }) {
  return (
    <Card
      sx={{
        marginBottom: 3,
        borderRadius: 3,
        boxShadow: 3,
      }}
    >
      <CardHeader
        title={task.title}
        titleTypographyProps={{
          fontWeight: "bold",
          fontSize: "1.2rem",
        }}
        action={
          <Chip
            label={task.status}
            color={statusColors[task.status]}
            sx={{ fontWeight: "bold" }}
          />
        }
      />

      <Divider />

      <CardContent>
        <Typography sx={{ marginBottom: 1 }}>
          <strong>Responsable:</strong> {task.owner}
        </Typography>

        <Typography>
          <strong>Fecha límite:</strong> {task.dueDate}
        </Typography>
      </CardContent>
    </Card>
  );
}
