import Feed from "./components/Feed"
import Sidebar from "./components/Sidebar"
import Rightbar from "./components/Rightbar"
import { Box, Container, createTheme, ThemeProvider } from "@mui/material"
import Stack from "@mui/material/Stack"
import Navbar from "./components/Navbar"
import Add from "./components/Add"
import { createContext, useState } from "react"

export const themeData = createContext();
function App() {
  const [mode, setMode] = useState("dark")
  const darkTheme = createTheme({
    palette: {
      mode: mode
    }
  })

  return (
    <themeData.Provider value={{ mode, setMode }}>
      <ThemeProvider theme={darkTheme}>
        <Box bgcolor={"background.default"} color={"text.primary"}>
          <Navbar></Navbar>
          <Stack direction="row" spacing={2} justifyContent="space-between">
            <Sidebar></Sidebar>
            <Feed></Feed>
            <Rightbar></Rightbar>
          </Stack>
          <Add />
        </Box>
      </ThemeProvider >
    </themeData.Provider>
  )
}

export default App
