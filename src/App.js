import "./App.css";

function App() {

  return (
    <>

      {/* NAVBAR */}
      <nav>
        <h2>Akanksha dubey</h2>

        <div>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>



      {/* HERO SECTION */}

      <section id="home" className="hero">


        <div className="hero-text">


          <h1>
            Hi, I'm Akanksha Dubey 👋
          </h1>


          <h3>
            Fresher Frontend Developer
          </h3>



          <p>
            I am an aspiring Frontend Developer passionate about
            building modern, responsive and user-friendly websites.
          </p>


          <p>
            I have hands-on experience with HTML, CSS, JavaScript
            and React basics. I love transforming ideas into
            interactive web experiences.
          </p>


          <p>
            Currently looking for an opportunity where I can
            learn, grow and contribute as a Frontend Developer.
          </p>



          <button>
            Let's Work Together 🚀
          </button>


        </div>



        <div className="profile-box">

          👩‍💻

        </div>


      </section>






      {/* ABOUT */}

      <section id="about">


        <h2>About Me</h2>


        <div className="card">


          <p>
            I am a motivated fresher developer with a strong interest
            in frontend technologies. I enjoy creating clean UI designs,
            solving problems and learning new tools.
          </p>


          <p>
            My goal is to become a skilled Frontend Developer and
            build applications that provide a great user experience.
          </p>


        </div>


      </section>







      {/* SKILLS */}

      <section id="skills">


        <h2>Technical Skills</h2>


        <div className="skills">


          <div>
            HTML
          </div>


          <div>
            CSS
          </div>


          <div>
            JavaScript
          </div>


          <div>
            React
          </div>


          <div>
            Responsive Design
          </div>


          <div>
            Git & GitHub
          </div>


        </div>


      </section>








      {/* WHY ME */}

      <section>


        <h2>
          Why Hire Me?
        </h2>


        <div className="card">


          <p>
            ✔ Quick learner and passionate about technology
          </p>


          <p>
            ✔ Good understanding of frontend fundamentals
          </p>


          <p>
            ✔ Interested in creating responsive web applications
          </p>


          <p>
            ✔ Ready to learn and work in a professional environment
          </p>


        </div>


      </section>








      {/* PROJECT */}


      <section id="projects">


        <h2>
          Featured Project
        </h2>



        <div className="project-card">


          <h3>
            💰 Personal Finance Tracker (Web App)
          </h3>



          <p>
            A responsive web application that helps users manage
            their income and expenses.
          </p>


          <p>

            Features:
            <br/>
            ✔ Income & Expense Tracking
            <br/>
            ✔ Real-time Balance Calculation
            <br/>
            ✔ Simple User Friendly Interface

          </p>



          <a
          href="https://Akanksha-1510.github.io/personal-finance-tracker/"
          target="_blank"
          rel="noreferrer">

          🚀 Live Demo

          </a>



          <a
          href="https://github.com/Akanksha-1510/personal-finance-tracker"
          target="_blank"
          rel="noreferrer">

          💻 GitHub

          </a>


        </div>


      </section>








      {/* CONTACT */}


      <section id="contact">


        <h2>
          Contact Me
        </h2>



        <div className="card">


          <p>
            📧 akankshadubeymumbai@gmail.com
          </p>


          <p>
            📱 8369686488
          </p>



          <p>
            I am open to Frontend Developer opportunities.
          </p>


        </div>


      </section>







      <footer>

        © 2026 Akanksha Dubey | Frontend Developer

      </footer>


    </>
  );
}


export default App;