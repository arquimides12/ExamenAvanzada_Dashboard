import { Stack, Button } from "@mui/material";

interface Props {
  selected: string;
  onChange: (s: "Pendiente" | "En progreso" | "Completada") => void;
}

export default function StatusFilter({ selected, onChange }: Props) {
  return (
    <Stack direction="row" spacing={2} marginY={3}>
      <Button
        variant={selected === "Pendiente" ? "contained" : "outlined"}
        sx={{
          backgroundColor: selected === "Pendiente" ? "orange" : "",
          fontWeight: "bold",
        }}
        onClick={() => onChange("Pendiente")}
      >
        Pendientes
      </Button>

      <Button
        variant={selected === "En progreso" ? "contained" : "outlined"}
        sx={{
          backgroundColor: selected === "En progreso" ? "#4aa9ff" : "",
          fontWeight: "bold",
        }}
        onClick={() => onChange("En progreso")}
      >
        En progreso
      </Button>

      <Button
        variant={selected === "Completada" ? "contained" : "outlined"}
        sx={{
          backgroundColor: selected === "Completada" ? "lightgreen" : "",
          fontWeight: "bold",
        }}
        onClick={() => onChange("Completada")}
      >
        Completadas
      </Button>
    </Stack>
  );
}
