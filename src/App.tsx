import DashboardPage from "./pages/DashboardPage";
import { Box } from "@mui/material";

export default function App() {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        backgroundColor: "#fafafa",
      }}
    >
      <DashboardPage />

      {/* Este Box ocupa espacio flexible, empuja el footer */}
      <Box sx={{ flex: 1 }} />

      {/* Footer fijo abajo */}
      {/* Lo renderiza DashboardPage, pero aquí nos aseguramos del spacing */}
    </Box>
  );
}
