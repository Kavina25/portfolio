import{Card,CardContent,Typography,Container,Grid} from "@mui/material"
const Projects =()=>{
    return(
        <Container sx={{textAlign:"center",marginTop:"2rem"}}>
            <Grid container spacing={1}>

                <Grid >
                    <Card >
                        <CardContent>
                            <Typography varient ="h3" component="div">Portfolio</Typography>
                            <Typography varient ="body2" color="text.secondary">Build using React</Typography>
                        </CardContent>
                    </Card >

                </Grid>
                <Grid ><Card>
                        <CardContent>
                            <Typography varient ="h3" component="div">IoT insight dashboard</Typography>
                            <Typography varient ="body2" color="text.secondary">A real time sensor data monitoring sysyem</Typography>
                        </CardContent>
                    </Card>
</Grid>
                <Grid >
                    <Card>
                        <CardContent>
                            <Typography varient ="h3" component="div">Career Bridge job portal</Typography>
                            <Typography varient ="body2" color="text.secondary">A role-based recruitment platform for students and employers</Typography>
                        </CardContent>
                    </Card>
</Grid>
                <Grid><Card >
                        <CardContent>
                            <Typography varient ="h1" component="div">Real time chat app</Typography>
                            <Typography varient ="body2" color="text.secondary">Using websockets</Typography>
                        </CardContent>
                    </Card>
</Grid>
            </Grid>
            
        </Container>
    )
};
export default Projects;