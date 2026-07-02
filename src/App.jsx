import "./App.css";

import heroImage from "./assets/hero.png";
// import softwareImage from "./assets/software-engineering.png";
// import dataImage from "./assets/data-visualization.png";
// import aiImage from "./assets/ai-portfolio.png";

function App() {
  return (
    <main className="site">
      <header className="nav">
        <div className="logo">Andy Greenhaw</div>

        <nav>
          {/* Replace # with real routes later */}
          <a href="#">Software</a>
          <a href="#">Visualization</a>
          <a href="#">About</a>
          <a href="#">Resume</a>
          <a href="#">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <img
          className="heroImage"
          src={heroImage}
          alt="Immersive VR portfolio preview"
        />

        <div className="heroOverlay" />

        <div className="heroText">
          <h1>
            I build technology and visual solutions that help people understand
            complex ideas
          </h1>

          <h2>
            From courtroom VR exhibits and military training tools to AI-powered
            accessibility apps used in education and government — my work sits at the
            intersection of interactive storytelling, creative design, and immersive
            engineering.
          </h2>

          <div className="heroButtons">
            <a href="#" className="primaryButton">
              View My Work
            </a>

            <a href="#" className="secondaryButton">
              Ask My Portfolio
            </a>
          </div>
        </div>
      </section>

      <section className="featured">
        <p className="eyebrow">Featured Areas</p>
        <h3>Explore my work</h3>

        <div className="cardGrid">
          <article className="featureCard">
            <img src={heroImage} alt="Software engineering project preview" />
            <div>
              <h4>Software Engineering</h4>
              <p>
                React apps, accessibility tools, interactive experiences, and
                production-focused frontend engineering.
              </p>

              {/* Link this to /software later */}
              <a href="#">Explore Software →</a>
            </div>
          </article>

          <article className="featureCard">
            <img src={heroImage} alt="Data visualization project preview" />
            <div>
              <h4>Data Visualization</h4>
              <p>
                Courtroom VR, accident reconstruction, medical animation,
                aerospace visualization, and complex visual storytelling.
              </p>

              {/* Link this to /visualization later */}
              <a href="#">Explore Visualization →</a>
            </div>
          </article>

          <article className="featureCard">
            <img src={heroImage} alt="AI portfolio assistant preview" />
            <div>
              <h4>AI Portfolio Assistant</h4>
              <p>
                A guided assistant that lets visitors ask questions about my
                projects, skills, background, and case studies.
              </p>

              {/* Link this to /ask later */}
              <a href="#">Ask a Question →</a>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}

export default App;