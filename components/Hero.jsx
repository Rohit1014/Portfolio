import Typewriter from "typewriter-effect";

function Hero() {
  return (
    <section className="hero">

      <h1>Hi, I'm Rohit Pandey</h1>

      <Typewriter
        options={{
          strings: [
            "Full Stack Developer",
            "MERN Stack Developer",
            "React Developer",
            "Frontend Developer",
            "Backend Developer"
            
          ],
          autoStart: true,
          loop: true
        }}
      />

      <div className="hero-buttons">
        <a href="#projects">View Projects</a>
        <a href="#contact">Contact Me</a>
      </div>

    </section>
  );
}

export default Hero;