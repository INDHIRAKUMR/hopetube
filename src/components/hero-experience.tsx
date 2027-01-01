export function HeroExperience() {
  return (
    <div className="hero-film" aria-hidden="true">
      <video className="hero-film-video" autoPlay muted loop playsInline preload="metadata">
        <source src="https://www.pexels.com/download/video/35994704/" type="video/mp4" />
      </video>
      <div className="hero-film-wash" />
      <div className="hero-film-caption">
        <span>FORM / MOTION / POSSIBILITY</span>
        <span>01 — DIGITAL ENGINEERING</span>
      </div>
      <a className="hero-film-credit" href="https://www.pexels.com/video/looping-abstract-green-animation-with-geometric-patterns-35994704/" target="_blank" rel="noreferrer">
        3D abstract motion by Colin Jones · Pexels
      </a>
    </div>
  );
}
