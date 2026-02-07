import homeBg from "../assets/home-bg.jpg"; // make sure this path is correct

function Home() {
  return (
    <section className="hero-img-section">
      {/* Dark overlay */}
      <div className="overlay"></div>

      {/* Background image */}
      <img src={homeBg} alt="Wilfred Obodai" className="hero-img" />

      {/* Text content */}
      <div className="hero-content">
        <h1>Wilfred Obodai</h1>
        <p>Virtual Assistant | Web Developer</p>
      </div>
    </section>
  );
}

export default Home;
