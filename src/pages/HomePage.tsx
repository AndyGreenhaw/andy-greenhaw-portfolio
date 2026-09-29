import '../styles/HomePage.scss';
import { Link } from 'react-router-dom';

import educationImage from '../assets/work-experience-education.png';
import litigationImage from '../assets/work-experience-litigation.png';
import militaryImage from '../assets/work-experience-military.png';

const workItems = [
  {
    category: 'Education',
    title: 'Education Software',
    description:
      'Accessible software and interactive tools for large-scale administration and assessment.',
    technologies: ['React', 'JavaScript', 'PostgreSQL', 'Accessibility', 'Visualization'],
    image: educationImage,
    path: '/experience/education-experience',
  },
  {
    category: 'Visualization',
    title: 'Courtroom Technology',
    description:
      'Interactive visualization, animation, and virtual reality used in high-profile court cases.',
    technologies: ['Frontend Applications', 'Accident Reconstruction', 'Virtual Reality'],
    image: litigationImage,
    path: '/experience/litigation-experience',
  },
  {
    category: 'Interactive Media',
    title: 'Military & Government',
    description:
      'Web applications, interactive communication tools, and a suicide-intervention mobile app.',
    technologies: ['Mobile Apps', 'Web Applications', 'Interactive Communication Tools', 'Animation'],
    image: militaryImage,
    path: '/experience/military-experience',
  },
];

function HomePage() {
  return (
    <>
      <header>
        <a href="#top"><strong>Andy Greenhaw</strong></a>

        <nav>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main id="top">

        <section className="hero">
          <p className="eyebrow">Software Engineer + Interactive Developer</p>

          <h1>I create software and design interactive experiences</h1>

          <p>
            Building deployable applications for projects involving large-scale 
            education administration and assessment; high-profile courtroom communication technology;
            and a variety of military and government operations
          </p>

          <div className="workButton">
            <a href="#work">
              View My Work
            </a>

            <div className="heroLine" />
          </div>
        </section>

        <section id="work">
          <p className="eyebrow">Experience</p>

          <div className="work">
            {workItems.map((item) => (
              <Link to={item.path} className="card" key={item.title}>
                <img src={item.image} alt="" />

                <div>
                  <small>{item.category}</small>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>

                  <p className="tags">
                    {item.technologies.join(' • ')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section id="about">
          <p className="eyebrow">About</p>

          <h2>Engineering, visualization, and storytelling.</h2>

          <div className="about">
            <p>
              I'm a software engineer who started his career in journalism
              working for Al Jazeera.
            </p>

            <p>
              After moving to Colorado, I started working for a military
              contractor called Hangar 30 where I specialized in web design,
              software development, and interactive presentations. I worked on
              projects spanning the Air Force, Special Forces, the Defense
              Intelligence Agency, and National Defense University.
            </p>

            <p>
              After working for a year in aerospace for the Colorado Space
              Business Roundtable, I found a job building courtroom exhibits
              including Digital Injury Presentations, 3D Accident
              Reconstruction, Virtual Reality exhibits, and complex litigation
              presentations requiring real-world accuracy.
            </p>

            <p>
              Today, I work on education software for K–12 and college students,
              requiring rigorous accessibility and intuitive experience design
              to help students learn, teachers teach, and administrators assess
              performance.
            </p>
          </div>
        </section>

        <section id="contact">
          <h2>React • JavaScript • Node.js • PostgreSQL • Accessibility • Visualization</h2>
        </section>

      </main>

      <footer>
        <span>© 2026 Andy Greenhaw</span>

        <nav>
          <a href="#">GitHub</a>
          <a href="#">LinkedIn</a>
          <a href="mailto:andy.greenhaw@gmail.com">Email</a>
        </nav>
      </footer>
    </>
  );
}

export default HomePage;