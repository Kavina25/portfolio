import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Welcome from './Welcome.jsx';
import Login from"./modules/Login.jsx"
import Register from"./modules/Register.jsx"
import {BrowserRouter,Routes,Route} from 'react-router-dom';
import {ThemeProvider}from "./modules/ThemeContext.jsx";
import Navbar from './component/Navbar.jsx';
import Portfolio from './modules/Portfolio.jsx';
import Projects from './modules/Projects.jsx';
import Skills from './modules/Skills.jsx';
import {Box } from "@mui/material";

function App() {
  const [count, setCount] = useState(0)
  console.log("count=>",count);

  return (
    <BrowserRouter>
    <Box sx={{ 
      minHeight:"100vh",
      background:"linear -gradient(135deg,#0f2027,#203a43,#2c5364)",color:"white"
    }}></Box>
    <Navbar/>
    <Routes>
      <Route path ="/" element={<Login/>}/>
      <Route path ="/register" element={<Register/>}/>
      <Route path ="/portfolio" element={<Portfolio></Portfolio>}/>
      <Route path ="/projects" element={<Projects/>}/>
      <Route path ="/skills" element={<Skills/>}/>
      </Routes>
      </BrowserRouter>
  );
};

export default App;
