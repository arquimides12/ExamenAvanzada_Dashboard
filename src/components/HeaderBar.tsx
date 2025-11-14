import { AppBar, Toolbar, Typography, Box } from "@mui/material";

export default function HeaderBar({ user }: { user: string }) {
  return (
    <AppBar
      position="static"
      sx={{ backgroundColor: "green", paddingY: 1 }}
      elevation={2}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography variant="h5" sx={{ fontWeight: "bold", color: "white" }}>
          Course Tasks Dashboard
        </Typography>

        <Typography variant="body2" sx={{ color: "white", opacity: 0.9 }}>
          Usuario: {user}
        </Typography>
      </Toolbar>
    </AppBar>
  );
}
