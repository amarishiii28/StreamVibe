 
function Hero() {
  return (
    <section className="hero">
      <div className="hero-content">

        <h1>Stranger Things</h1>

        <p>
          When a young boy disappears, a small town
          uncovers a mystery involving secret experiments,
          supernatural forces and one strange little girl.
        </p>

        <div className="hero-buttons">
          <button className="hero-watch">
            ▶ Watch Now
          </button>

          <button className="hero-info">
            More Info
          </button>
        </div>

        <div className="hero-video">
          <video controls width="100%">
            <source src="/sample.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>

      </div>
    </section>
  );
}

export default Hero;
