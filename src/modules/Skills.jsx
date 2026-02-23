 import { Box, Typography, Grid, Paper } from "@mui/material";

function Skills() {
  const skillCategories = [
    {
      title: "Frontend",
      skills: ["HTML", "CSS", "JavaScript", "React"]
    },
    {
      title: "Backend",
      skills: ["Node.js", "Express", "MongoDB"]
    },
    {
      title: "Programming",
      skills: ["C", "C++", "Java"]
    }
  ];

  return (
    <Box sx={{ p: 5 }}>
      <Typography
        variant="h3"
        align="center"
        sx={{ fontWeight: "bold", mb: 5 }}
      >
        MY SKILLS
      </Typography>

      <Grid container spacing={4}>
        {skillCategories.map((category, index) => (
          <Grid item xs={12} md={4} key={index}>
            <Paper
              elevation={6}
              sx={{
                p: 4,
                textAlign: "center",
                borderRadius: 4,
                background: "linear-gradient(135deg,#1e3c72,#2a5298)",
                color: "white"
              }}
            >
              <Typography
                variant="h4"
                sx={{ fontWeight: "bold", mb: 3 }}
              >
                {category.title}
              </Typography>

              {category.skills.map((skill, i) => (
                <Typography
                  key={i}
                  variant="h5"
                  sx={{
                    fontWeight: "bold",
                    mb: 1,
                    letterSpacing: 1
                  }}
                >
                  {skill}
                </Typography>
              ))}
            </Paper>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default Skills;