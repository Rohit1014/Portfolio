import { useEffect,useState } from "react"
import axios from "axios"

function Projects(){

const [projects,setProjects] = useState([])

useEffect(()=>{

axios.get("https://portfolio-backend-1-2tnd.onrender.com/api/projects")
.then((res)=>{
setProjects(res.data)
})
.catch((err)=>{
console.log(err)
})

},[])

return(

<section className="projects" id="projects">

<h2>My Projects</h2>

<div className="project-grid">

{projects.map((project)=>(

<div className="project-card" key={project._id}>

<h3>{project.title}</h3>

<p>{project.description}</p>

<div className="project-links">

<a href={project.github} target="_blank">GitHub</a>

{project.demo && (
<a href={project.demo} target="_blank">Live Demo</a>
)}

</div>

</div>

))}

</div>

</section>

)

}

export default Projects