import{Card,CardContent,Typography,Box,Button,TextField}from "@mui/material";
import {useState,useEffect} from "react"
import{useNavigate} from "react-router-dom"
import axios from "axios"
const Register=()=>{
    const navigate = useNavigate();

     const[registerData,setRegisterData]=useState({});
     const handleSubmit=()=>{

     
        console.log("registerData=>",registerData);
     }
        const handleChange=(event)=>{
            console.log("event=>",event.target.name,event.target.value);
            setRegisterData((prev)=>({
                ...prev,[event.target.name]:event.target.value,
            }))
        };
         useEffect(()=>{
                console.log("Register Component Mounted");
                axios 
                

                .get("https://jsonplaceholder.typicode.com/users")
                .then((response)=>{
                    console.log("Fetched Data=>",response.data);
                })
                .catch((error)=>{
                    console.error("Error fetching data=>",error);
                })
            
                
            },[])
    return(
        <Card sx={{minWidth:275,marginBottom:2}}>
        <CardContent>
            <Typography variant ="h5" component="div">
                Register
            </Typography>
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
            <Button varient="contained" color="primary">
                Submit
            </Button>
        
        </CardContent>
        </Card>
    )
};
export default Register;