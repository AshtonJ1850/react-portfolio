const skills = ['HTML', 'CSS', 'JavaScript', 'Node.js & Express', 'MongoDB']

function Skills() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <ul className="skill-list">
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </section>
  )
}

export default Skills
