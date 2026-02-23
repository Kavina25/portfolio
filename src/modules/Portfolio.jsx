import {Container,Avatar,Typography,Button} from '@mui/material'
import Kavina from "../assets/Kavina.jpeg" 

const Portfolio=()=>{
    return(
        <Container sx={{textAlign:"center",py:15}} >
            <Avatar
              
              
               alt="Kavi"
               src={Kavina}
              
               sx={{ width:160,height:160,margin:'0 auto',border:"5px solid white",boxShadow:"0 0 40px rgba(238, 0, 255, 0.6)"}}/>
               <Typography variant="h3" sx={{mt:3,fontWeight:"bold",background:"linear-gradient(90deg,#00c6ff,#0072ff)",WebkitBackgroundClip:"text",WebkitBackgroundColor:"transparent"}} >
                 Kavina P 
               </Typography>
               <Typography variant="h6" mt={1}>
                 Full Stack developer
               </Typography>
               <Button variant ="contained" color="primary" sx={{marginTop:"1rem"}} target="_blank" href ="https://www.linkedin.com/in/kavina-palanisamy-48680b386/">
                LinkedIn
               </Button>
               </Container >
    );
};
export default Portfolio;