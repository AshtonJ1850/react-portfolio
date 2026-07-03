const experience = [
  {
    role: 'Freelance Web Developer',
    where: 'Self-employed',
    details:
      'Designed and built websites for local businesses, including a dumpster rental company and a junk removal company. Handled everything from layout and styling to getting the sites live.',
  },
  {
    role: 'Web Development Student',
    where: 'Wake Technical Community College',
    details:
      'Second year student. Recent coursework includes building REST APIs with Express, implementing JWT authentication, and connecting applications to MongoDB Atlas. Currently learning React.',
  },
  {
    role: 'Class Projects',
    where: 'Wake Tech Coursework',
    details:
      'Completed multiple graded backend projects, including a full CRUD REST API and a Task Tracker API with user registration, login, and protected routes, all tested with Thunder Client and pushed to GitHub.',
  },
]

function Experience() {
  return (
    <section id="experience">
      <h2>Experience</h2>
      {experience.map((item) => (
        <div className="experience-item" key={item.role}>
          <h3>{item.role}</h3>
          <p className="where">{item.where}</p>
          <p>{item.details}</p>
        </div>
      ))}
    </section>
  )
}

export default Experience
