import {useEffect,useState,useContext} from "react"
import{useNavigate}from "react-router-dom";
import {Box,Button,Card,CardContent,Typography,TextField} from "@mui/material"
import{ThemeContext} from "./ThemeContext"

const Login =()=>{
    const navigate=useNavigate();
    const{theme,toggleTheme}=useContext(ThemeContext);
    console.log("theme=>",theme);
    const[loginData,setLoginData]=useState(null);
    const handleSubmit=()=>{

    
    console.log("loginData=>",loginData);
    };
    const handleChange=(event)=>{
        console.log("event=>",event.target.name,event.target.value);
        setLoginData((prev)=>({
            ...prev,[event.target.name]:event.target.value,
        }))
    };
    const handleNavigate=()=>{
        navigate("/register");
    }
    useEffect(()=>{
        console.log("Login Component Mounted");
    },[]);
    return(<>
    <Card sx ={{minWidth:275,marginBottom:2,background:theme==="light"?"#fff":"#333",color:theme==="light"?"#000":"#fff"}}>
        <CardContent>
            <Typography varient="h2">Login</Typography>
            <Button onClick={toggleTheme} varient="contained"color="primary">
                ToggleTheme
            </Button>
            <Box>
            <TextField label="Email"
             varient="outlined" 
             name="email"
             fullWidth margin="normal"
              placeholder="Enter your email"
              onChange={handleChange}/>
            </Box>
            <Box>
             <TextField label="Password"
             varient="outlined"
              type="password"
               fullWidth margin="normal" 
               placeholder="Enter your password"
                onChange={handleChange}/>
            </Box>
            <Box sx ={{display:"flex",justifyContent:"space-between"}}>

           
            <Button sx={{mr:3}} varient="contained" color="primary" onclick={handleSubmit}>
                Submit
            </Button>
            <Button varient="contained" color="primary" onClick={handleNavigate}>
                Register
            </Button>
             </Box>
        </CardContent>
    </Card>
        
       
        </>

    )

};
export default Login;
    