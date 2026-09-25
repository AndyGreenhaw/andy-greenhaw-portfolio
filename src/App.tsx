import './App.css';
import placeholderImage from './assets/placeholder-800x450.png';
import educationImage from './assets/work-experience-education.png';
import litigationImage from './assets/work-experience-litigation.png';
import militaryImage from './assets/work-experience-military.png';

type WorkItem = {
  category: string;
  title: string;
  description: string;
  technologies: string[];
  image: string;
};

const workItems: WorkItem[] = [
  {
    category: 'Education',
    title: 'Higher Education Assessment Software',
    description:
      'Accessible software and interactive tools for large-scale educational administration and assessment.',
    technologies: ['React', 'Accessibility', 'Visualization'],
    image: educationImage
  },
  {
    category: 'Visualization',
    title: 'High Impact Courtroom Technology',
    description:
      'Interactive visualization, animation, and Virtual Reality used in high-profile court cases.',
    technologies: ['VR', 'Animation', 'Interactive Media'],
    image: litigationImage
  },
  {
    category: 'Interactive Media',
    title: 'Military and Government Operations',
    description:
      'Web applications, animation, and interactive content developed for military programs.',
    technologies: ['Web', 'Interactive', 'Motion'],
    image: militaryImage
  },
];

function App() {
  return (
    <div className="site">
      {/* HEADER */}
      <header className="header">
        <div className="container nav">
          <a className="logo" href="#top">
            Andy Greenhaw
          </a>

          <nav className="navLinks" aria-label="Main navigation">
            <a href="#work">Work</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="hero">
          <div className="container heroContent">
            <p className="eyebrow">
              Software Engineer + Interactive Developer
            </p>
            <h1>
              I build software and design interactive experiences
            </h1>
            <p className="heroDescription">
              Working for two-decade in education assesment software, 
              courtroom communication technology, and military and government operations.
            </p>

            <a className="button" href="#work">
              View My Work ↓
            </a>
          </div>
        </section>

        {/* SELECTED WORK */}
        <section className="section" id="work">
          <div className="container">
            <div className="sectionHeading">
              <p className="eyebrow">Experience</p>
              <h2>A few areas I've worked in.</h2>
            </div>

            <div className="workGrid">
              {workItems.map((item) => (
                <article className="workCard" key={item.title}>
                  <div className="workImage">
                    <img
                      src={item.image}
                      alt=""
                      aria-hidden="true"
                    />
                  </div>

                  <div className="workContent">
                    <p className="cardCategory">{item.category}</p>

                    <h3>{item.title}</h3>

                    <p className="cardDescription">
                      {item.description}
                    </p>

                    <div className="tags">
                      {item.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ABOUT */}
        <section className="section about" id="about">
          <div className="container aboutGrid">
            <div>
              <p className="eyebrow">About</p>

              <h2>
                Engineering, visualization, and storytelling.
              </h2>
            </div>

            <div className="aboutCopy">
              <p>
                I'm a software engineer who started his career in journalism working for Al Jazeera.
              </p>

              <p>
                After moving to Colorado, I started working for a military contractor 
                called Hangar 30 where I specialized in in web design, software development,
                and interactive presentations. I worked on projects spanning the Air Force, 
                Special Forces, the Defense Intelligence Agency, and National Defense University. 
              </p>

              <p>
                After working for a year in aerospace for the Colorado Space Business Roundtable, I found a job 
                building jaw-dropping courtroom exhibits in the form of Digital Injury Presentations,
                3D Accident Reconstruction, Virtual Reality Exhibits, and complex litigation presentations
                requiring real-world accuracy for legal admissibility. 
              </p>

              <p>
                Today, I work on Education Software primarily for students K-12 and college with disibilities,
                which requires rigorous accessibility and thoroughly intuitive experience design to help students
                learn, teachers teach, and administrators assess performance.
              </p>
            </div>
          </div>
        </section>

        {/* SKILLS / CONTACT */}
        <section className="skills" id="contact">
          <div className="container">
            <div className="technologyList">
              <span>React</span>
              <span>JavaScript</span>
              <span>Node.js</span>
              <span>PostgreSQL</span>
              <span>Accessibility</span>
              <span>Visualization</span>
            </div>

            <footer className="footer">
              <p>© 2026 Andy Greenhaw</p>

              <div className="footerLinks">
                <a href="#">GitHub</a>
                <a href="#">LinkedIn</a>
                <a href="mailto:andy.greenhaw@gmail.com">Email</a>
              </div>
            </footer>
          </div>
        </section>
      </main>
    </div>
  );
}

export default App;