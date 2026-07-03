function ProjectCard({ title, description, image, alt, tech, link }) {
  return (
    <div className="project-card">
      <img src={image} alt={alt} />
      <div className="project-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <p className="tech">{tech.join(' | ')}</p>
        {link && (
          <a href={link} target="_blank" rel="noreferrer">
            View Project
          </a>
        )}
      </div>
    </div>
  )
}

export default ProjectCard
