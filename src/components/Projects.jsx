import ProjectCard from './ProjectCard'
import taskTrackerImg from '../assets/task-tracker.svg'
import primeDumpstersImg from '../assets/prime-dumpsters.png'
import unitedWeHaulImg from '../assets/united-we-haul.png'

const projects = [
  {
    title: 'Task Tracker API',
    description:
      'A RESTful API for managing tasks with full user authentication. Users can register, log in, and manage their own tasks. Built as my final project for a backend scripting course, connected to MongoDB Atlas.',
    image: taskTrackerImg,
    alt: 'Graphic for the Task Tracker API project',
    tech: ['Node.js', 'Express', 'MongoDB', 'JWT'],
    link: 'https://github.com/AshtonJ1850/task-tracker-api',
  },
  {
    title: 'Prime Dumpsters NC',
    description:
      'A live website I built for a dumpster rental company in North Carolina. Customers can view rental options and contact the business. This was a real client project, built from scratch.',
    image: primeDumpstersImg,
    alt: 'Screenshot of the Prime Dumpsters NC website homepage',
    tech: ['HTML', 'CSS'],
    link: 'https://primedumpstersnc.com/',
  },
  {
    title: 'United We Haul',
    description:
      'A live website for a junk removal company in North Carolina. Another real client project where I handled the design and build, keeping the layout simple and easy for customers to navigate.',
    image: unitedWeHaulImg,
    alt: 'Screenshot of the United We Haul website homepage',
    tech: ['HTML', 'CSS'],
    link: 'https://www.unitedwehaulnc.com',
  },
]

function Projects() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.title}
            title={project.title}
            description={project.description}
            image={project.image}
            alt={project.alt}
            tech={project.tech}
            link={project.link}
          />
        ))}
      </div>
    </section>
  )
}

export default Projects
