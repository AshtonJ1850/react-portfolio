import { useState } from 'react'
import photo from '../assets/ashton.jpg'

function About() {
  const [showMore, setShowMore] = useState(false)

  return (
    <section id="about">
      <h2>About Me</h2>
      <div className="about-content">
        <img src={photo} alt="Photo of Ashton Jackson" className="about-img" />
        <div>
          <p>
            I am a second year web development student at Wake Tech working toward
            becoming a full-stack developer. Most of my recent coursework has been
            on the backend side, building REST APIs with Node.js and Express,
            handling authentication with JWT, and storing data in MongoDB. I have
            also built real websites for local businesses using HTML and CSS, and
            right now I am learning React to handle the frontend side of things.
          </p>
          {showMore && (
            <p>
              Outside of class I like taking what I learn and applying it to real
              projects. Building sites for actual customers has taught me a lot
              about communicating with clients and delivering something they can
              actually use. My goal is to keep stacking skills until I can build
              and deploy a complete full-stack application on my own.
            </p>
          )}
          <button onClick={() => setShowMore(!showMore)}>
            {showMore ? 'Show Less' : 'Read More'}
          </button>
        </div>
      </div>
    </section>
  )
}

export default About
