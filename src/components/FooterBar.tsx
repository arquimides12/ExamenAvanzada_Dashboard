import { Box, Typography } from "@mui/material";

export default function FooterBar() {
  return (
    <Box
      sx={{
        padding: 2,
        backgroundColor: "#e0e0e0",
        textAlign: "center",
        marginTop: "auto",
      }}
    >
      <Typography
        variant="body2"
        sx={{ color: "#444", fontSize: "0.9rem", fontWeight: 500 }}
      >
        Programación Avanzada – Examen de Componentes
      </Typography>
    </Box>
  );
}
