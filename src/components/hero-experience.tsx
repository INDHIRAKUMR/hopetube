export function HeroExperience() {
  return (
    <div className="hero-film" aria-hidden="true">
      <video className="hero-film-video" autoPlay muted loop playsInline preload="metadata">
        <source src="https://www.pexels.com/download/video/12875143/" type="video/mp4" />
      </video>
      <div className="hero-film-wash" />
      <div className="hero-film-caption">
        <span>FORM / MOTION / POSSIBILITY</span>
        <span>01 — DIGITAL ENGINEERING</span>
      </div>
      <a className="hero-film-credit" href="https://www.pexels.com/video/3d-cg-animation-of-an-abstract-spinning-object-12874306/" target="_blank" rel="noreferrer">
        3D motion by Colin Jones · Pexels
      </a>
    </div>
  );
}
