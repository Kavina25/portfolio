import {AppBar,Toolbar,Button} from "@mui/material"
import{Link}from "react-router-dom"
const Navbar=()=>{
    return(
        <AppBar position="static" sx={{boxShadow:3}}>
            <Toolbar>
                <Button color="inherit" component={Link}to="/portfolio">
                Home</Button>
                <Button color="inherit" component={Link} to ="/projects">Projects</Button>
                <Button color="inherit" component={Link} to ="/skills">Skills</Button>
            </Toolbar>
        </AppBar>
    )
}
export default Navbar;