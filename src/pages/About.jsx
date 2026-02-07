import aboutImg from "../assets/about.jpg"; // your picture

function About() {
  return (
    <section className="about-section" id="about">
      <h2 className="section-title">About Me</h2>
      <hr className="section-line" />

      <div className="about-container">
        {/* Image */}
        <div className="about-image">
          <img src={aboutImg} alt="Wilfred Obodai" />
        </div>

        {/* Text */}
        <div className="about-content">
          <p>
            Hello and welcome! My name is <strong>Wilfred Torgbor Obodai</strong>, I'm a
            passionate and self-motivated Certified Virtual Assistant and Full-Stack
            Developer. I'm building my skills to create innovative digital
            solutions while helping clients streamline their work.
          </p>

          <h3>My Journey So Far</h3>

          <p>
            <strong>As a Virtual Assistant</strong>, I've developed my skills
            through personal projects and volunteer work. I've learned how to
            manage tasks efficiently, organize data, and communicate clearly.
            This has taught me invaluable skills in problem-solving and attention
            to detail, qualities that are essential for building great products
            and providing excellent service.
          </p>

          <p>
            <strong>As an Aspiring Software Developer</strong>, I'm driven by a
            desire to build things from scratch. I've always loved finding
            efficient ways to get things done, and coding is the ultimate tool
            for that. My journey into software development is a natural extension
            of my virtual assistant work; I'm learning to automate the very tasks
            I used to do manually.
          </p>

        </div>
      </div>
    </section>
  );
}

export default About;
