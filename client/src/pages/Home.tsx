import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import gsap from "gsap";
import { ScrollToPlugin } from "gsap/ScrollToPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type * as THREE from "three";
import { ArrowUpRight, ChevronDown, Instagram, Menu, Play, Plus, Volume2, VolumeX, X } from "lucide-react";

gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

const placeholderImages = {
  lighthouse: "https://files.manuscdn.com/search-media/310519664173752298/VubJgQSJ5BSgFGAtSYSK52/VsTgpPMoDvAYobzyG4zMrh.jpg",
  wedding: "https://files.manuscdn.com/search-media/310519664173752298/VubJgQSJ5BSgFGAtSYSK52/mw48FWEHchcsBzFQs7TtX.jpg",
  camera: "https://files.manuscdn.com/search-media/310519664173752298/VubJgQSJ5BSgFGAtSYSK52/sqXiz2U8yQ3b2pQfa3PvTP.jpg",
  event: "https://files.manuscdn.com/search-media/310519664173752298/VubJgQSJ5BSgFGAtSYSK52/BxRZDgNLCiWKpYYsVbZ3Aj.jpg",
};

const services = [
  ["01", "Professional photography", "Weddings, brands, products, portraits and special occasions — captured with intention.", placeholderImages.wedding],
  ["02", "Cinematic videography", "High-quality films built around story, atmosphere and the details that stay with you.", placeholderImages.camera],
  ["03", "Wedding films", "Authentic emotion, real celebration and an edit that lets the day breathe again.", placeholderImages.event],
  ["04", "Corporate films", "Clear, confident visual stories for businesses, teams and ambitious launches.", placeholderImages.camera],
  ["05", "Commercial production", "Creative advertisements, product films and promotional worlds with a human pulse.", placeholderImages.wedding],
  ["06", "Event production", "Professional coverage and production for celebrations, corporate events and special occasions.", placeholderImages.event],
];

const projects = [
  ["Weddings", "Wedding stories", placeholderImages.wedding, "Editable portfolio placeholder"],
  ["Events", "Event stories", placeholderImages.event, "Editable portfolio placeholder"],
  ["Commercials", "Commercial stories", placeholderImages.camera, "Editable portfolio placeholder"],
  ["Brand Films", "Brand stories", placeholderImages.lighthouse, "Editable portfolio placeholder"],
  ["Product Photography", "Product stories", placeholderImages.camera, "Editable portfolio placeholder"],
  ["Portraits", "Portrait stories", placeholderImages.wedding, "Editable portfolio placeholder"],
];

const process = [["01", "Discover", "Understanding the client’s vision."], ["02", "Plan", "Developing the creative direction and production strategy."], ["03", "Create", "Executing photography, cinematography and production."], ["04", "Deliver", "Providing polished final creative work."]];

function LighthouseCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const touchDevice = window.matchMedia("(max-width: 800px), (pointer: coarse)").matches;
    if (touchDevice) { canvas.style.display = "none"; return; }
    let disposed = false;
    let cleanup = () => {};
    void import("three").then(THREE => {
      if (disposed) return;
    const isMobile = window.matchMedia("(max-width: 800px), (pointer: coarse)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(26, 1, 0.1, 100);
    camera.position.set(5.8, 3.3, 8.5);
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: !isMobile }); }
    catch { canvas.style.display = "none"; return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1 : 1.35));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    const root = new THREE.Group();
    root.position.set(0, -2.4, 0);
    root.rotation.y = -0.26;
    scene.add(root);
    scene.add(new THREE.HemisphereLight(0x8899aa, 0x08090a, 1.7));
    const key = new THREE.DirectionalLight(0xffd7a1, 5.5); key.position.set(3, 7, 4); scene.add(key);
    const warm = new THREE.PointLight(0xffbf66, 12, 10); warm.position.set(0, 4.7, .2); scene.add(warm);

    const weatherTexture = (seed: number, contrast: number) => {
      const size = 96; const data = new Uint8Array(size * size * 4);
      for (let i = 0; i < data.length; i += 4) { const n = Math.max(0, Math.min(255, 138 + Math.sin(i * .17 + seed) * 32 + (Math.random() - .5) * 75)); data[i] = n; data[i + 1] = n; data[i + 2] = n; data[i + 3] = 255; }
      const texture = new THREE.DataTexture(data, size, size, THREE.RGBAFormat); texture.needsUpdate = true; texture.wrapS = texture.wrapT = THREE.RepeatWrapping; texture.repeat.set(2.5, 2.5); texture.colorSpace = THREE.NoColorSpace; return texture;
    };
    const stoneNoise = weatherTexture(3, .8); const brassNoise = weatherTexture(12, .35);
    const stone = new THREE.MeshStandardMaterial({ color: 0x303436, roughness: .92, metalness: .08, roughnessMap: stoneNoise, bumpMap: stoneNoise, bumpScale: .24 });
    const darkStone = new THREE.MeshStandardMaterial({ color: 0x131719, roughness: .98, metalness: .04, roughnessMap: stoneNoise, bumpMap: stoneNoise, bumpScale: .16 });
    const brass = new THREE.MeshStandardMaterial({ color: 0x9e7544, roughness: .38, metalness: .72, roughnessMap: brassNoise, bumpMap: brassNoise, bumpScale: .035 });
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xffd899, emissive: 0xff9e36, emissiveIntensity: 3.4, transparent: true, opacity: .78, roughness: .08, transmission: .18, thickness: .12 });

    const rock = new THREE.Mesh(new THREE.DodecahedronGeometry(2.55, 1), stone); rock.scale.set(1.38, .48, 1); root.add(rock);
    for (let i = 0; i < 17; i++) { const pebble = new THREE.Mesh(new THREE.DodecahedronGeometry(.14 + Math.random() * .3, 0), darkStone); const angle = (i / 17) * Math.PI * 2; pebble.position.set(Math.cos(angle) * (1.65 + Math.random() * .65), .15 + Math.random() * .18, Math.sin(angle) * (1.05 + Math.random() * .35)); pebble.scale.y = .55; root.add(pebble); }
    const lower = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.7, .72, 7), darkStone); lower.position.y = .38; root.add(lower);
    const tower = new THREE.Mesh(new THREE.CylinderGeometry(.47, .94, 4.7, 8), stone); tower.position.y = 2.95; root.add(tower);
    for (let i = 0; i < 4; i++) { const weatherBand = new THREE.Mesh(new THREE.TorusGeometry(.62 - i * .055, .018, 6, 8), darkStone); weatherBand.position.y = 1.35 + i * 1.1; weatherBand.scale.x = 1.12; root.add(weatherBand); }
    const balcony = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, .14, 12), brass); balcony.position.y = 5.34; root.add(balcony);
    const room = new THREE.Mesh(new THREE.CylinderGeometry(.63, .63, .82, 10, 1, true), glass); room.position.y = 5.78; root.add(room);
    const roof = new THREE.Mesh(new THREE.ConeGeometry(.82, .54, 10), darkStone); roof.position.y = 6.46; root.add(roof);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(.1, 12, 8), brass); finial.position.y = 6.82; root.add(finial);
    for (let i = 0; i < 10; i++) { const rib = new THREE.Mesh(new THREE.BoxGeometry(.045, .9, .045), brass); const a = (i / 10) * Math.PI * 2; rib.position.set(Math.cos(a) * .59, 5.78, Math.sin(a) * .59); rib.rotation.y = -a; root.add(rib); }
    const lens = new THREE.Group(); lens.position.set(0, 5.78, 0); root.add(lens);
    const lensCore = new THREE.Mesh(new THREE.CylinderGeometry(.23, .23, .48, 24), glass); lensCore.rotation.z = Math.PI / 2; lens.add(lensCore);
    const beam = new THREE.Mesh(new THREE.ConeGeometry(.26, 6.8, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xffd991, transparent: true, opacity: .16, depthWrite: false, side: THREE.DoubleSide }));
    beam.rotation.z = Math.PI / 2; beam.position.set(3.2, 5.78, 0); lens.add(beam);
    const dust = new THREE.Points(new THREE.BufferGeometry(), new THREE.PointsMaterial({ color: 0xd5b27b, size: .035, transparent: true, opacity: .7 }));
    const particleCount = isMobile ? 55 : 180; const positions = new Float32Array(particleCount * 3); for (let i = 0; i < particleCount; i++) { positions[i * 3] = (Math.random() - .5) * 10; positions[i * 3 + 1] = Math.random() * 6; positions[i * 3 + 2] = (Math.random() - .5) * 5; } dust.geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3)); scene.add(dust);

    const resize = () => { const width = canvas.clientWidth || 520; const height = canvas.clientHeight || 620; renderer.setSize(width, height, false); camera.aspect = width / height; camera.updateProjectionMatrix(); };
    resize(); window.addEventListener("resize", resize);
    const trigger = ScrollTrigger.create({ trigger: ".hero", start: "top top", end: isMobile ? "+=600" : "+=900", scrub: isMobile ? .45 : 1.2, onUpdate: self => { if (!prefersReduced) { root.rotation.y = -0.26 + self.progress * (isMobile ? .62 : 1.65); root.rotation.x = self.progress * -.08; camera.position.z = 8.5 - self.progress * (isMobile ? .7 : 2.1); camera.position.y = 3.3 + self.progress * (isMobile ? .18 : .55); beam.rotation.y = self.progress * (isMobile ? .6 : 1.7); } } });
    let raf = 0; let lastFrame = 0; const tick = (time = 0) => { if (!isMobile || time - lastFrame > 32) { lastFrame = time; if (!prefersReduced) { lens.rotation.y += isMobile ? .006 : .012; dust.rotation.y += isMobile ? .00025 : .0007; } renderer.render(scene, camera); } raf = requestAnimationFrame(tick); }; tick();
    cleanup = () => { cancelAnimationFrame(raf); trigger.kill(); window.removeEventListener("resize", resize); renderer.dispose(); scene.traverse(obj => { if (obj instanceof THREE.Mesh) { obj.geometry.dispose(); const mats = Array.isArray(obj.material) ? obj.material : [obj.material]; mats.forEach(m => m.dispose()); } }); };
    });
    return () => { disposed = true; cleanup(); };
  }, []);
  return <canvas ref={canvasRef} className="lighthouse-canvas" aria-label="Procedural 3D lighthouse model" />;
}

function scrollTo(id: string) { gsap.to(window, { duration: 1.1, scrollTo: { y: id, offsetY: 12 }, ease: "power3.inOut" }); }

export default function Home() {
  const root = useRef<HTMLDivElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All work");
  const [selectedProcess, setSelectedProcess] = useState(0);
  const [videoPlaying, setVideoPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");

  const visibleProjects = useMemo(() => filter === "All work" ? projects : projects.filter(p => p[0] === filter), [filter]);

  useEffect(() => {
    const isMobile = window.matchMedia("(max-width: 800px), (pointer: coarse)").matches;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const ctx = gsap.context(() => {
      gsap.from(".nav", { y: -24, opacity: 0, duration: .8, ease: "power3.out" });
      gsap.from(".hero-copy > *", { y: 44, opacity: 0, duration: 1.1, stagger: .1, delay: .15, ease: "power3.out" });
      if (!isMobile && !prefersReduced) {
        gsap.to(".beam", { rotation: 360, duration: 9, repeat: -1, ease: "none" });
        gsap.to(".orb", { y: -18, duration: 3.8, repeat: -1, yoyo: true, ease: "sine.inOut" });
      }
      gsap.utils.toArray<HTMLElement>(".reveal").forEach(el => gsap.fromTo(el, { y: isMobile ? 18 : 36, opacity: 0 }, { y: 0, opacity: 1, immediateRender: false, scrollTrigger: { trigger: el, start: "top 84%", once: isMobile || prefersReduced }, duration: isMobile ? .55 : .9, ease: "power3.out" }));
      gsap.fromTo(".service-row", { x: isMobile ? -18 : -40, opacity: 0 }, { x: 0, opacity: 1, immediateRender: false, scrollTrigger: { trigger: ".service-list", start: "top 78%", once: isMobile }, duration: isMobile ? .55 : .8, stagger: isMobile ? .05 : .1, ease: "power3.out" });
      gsap.fromTo(".project-card", { y: isMobile ? 22 : 55, opacity: 0 }, { y: 0, opacity: 1, immediateRender: false, scrollTrigger: { trigger: ".project-grid", start: "top 78%", once: isMobile }, duration: isMobile ? .6 : .9, stagger: isMobile ? .06 : .12, ease: "power3.out" });
      if (!isMobile && !prefersReduced) {
        gsap.to(".filters", { x: 22, ease: "none", scrollTrigger: { trigger: ".work", start: "top bottom", end: "bottom top", scrub: 1 } });
        gsap.utils.toArray<HTMLElement>(".project-card").forEach((card, index) => {
          const image = card.querySelector<HTMLElement>(".project-image img");
          gsap.fromTo(card, { y: index % 2 ? 55 : -22, rotateZ: index % 2 ? 1.3 : -1.1 }, { y: index % 2 ? -55 : 38, rotateZ: 0, ease: "none", scrollTrigger: { trigger: card, start: "top bottom", end: "bottom top", scrub: 1.1 } });
          if (image) gsap.fromTo(image, { scale: 1.22, filter: "grayscale(1) brightness(.66)" }, { scale: 1.03, filter: "grayscale(.18) brightness(.92)", ease: "none", scrollTrigger: { trigger: card, start: "top 92%", end: "bottom 12%", scrub: 1 } });
        });
        gsap.fromTo(".showreel-image", { scale: 1.18 }, { scale: 1.02, ease: "none", scrollTrigger: { trigger: ".showreel", start: "top bottom", end: "bottom top", scrub: 1 } });
        gsap.fromTo(".showreel-content", { y: 80 }, { y: -40, ease: "none", scrollTrigger: { trigger: ".showreel", start: "top bottom", end: "bottom top", scrub: 1 } });
      }
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }, root);
    const onScroll = () => {
      const progress = window.scrollY / Math.max(1, document.body.scrollHeight - window.innerHeight);
      document.documentElement.style.setProperty("--scroll-progress", String(progress));
      document.querySelector(".nav")?.classList.toggle("scrolled", window.scrollY > 48);
    };
    window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
    return () => { ctx.revert(); window.removeEventListener("scroll", onScroll); };
  }, []);

  async function submitInquiry(e: FormEvent<HTMLFormElement>) {
    e.preventDefault(); setError("");
    const form = e.currentTarget; const data = Object.fromEntries(new FormData(form).entries());
    if (!data.name || !data.email || !data.details) { setError("Please add your name, email and a little about the project."); return; }
    try { const response = await fetch("/api/inquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) }); if (!response.ok) throw new Error(); setSent(true); form.reset(); }
    catch { setError("We couldn’t send that just now. Please try again or use WhatsApp."); }
  }

  return <div ref={root} className="site-shell">
    <div className="scroll-line" />
    <header className="nav">
      <button className="brand" onClick={() => scrollTo("#top")} aria-label="Back to top"><img className="brand-logo" src="/assets/branding/lighthouse-logo.png" alt="The Lighthouse Productions logo"/><span>THE LIGHTHOUSE<br/><em>PRODUCTIONS</em></span></button>
      <nav className="desktop-nav">{[["Home", "#top"], ["Our work", "#work"], ["Services", "#services"], ["About us", "#about"], ["Contact", "#contact"]].map(([label, id]) => <button key={id} onClick={() => scrollTo(id)}>{label}</button>)}</nav>
      <button className="nav-cta" onClick={() => scrollTo("#contact")}>Let’s create something <ArrowUpRight size={15}/></button>
      <button className="menu-button" aria-label="Open navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </header>
    {menuOpen && <div className="mobile-menu">{[["Home", "#top"], ["Our work", "#work"], ["Services", "#services"], ["About us", "#about"], ["Contact", "#contact"]].map(([label, id]) => <button key={id} onClick={() => { setMenuOpen(false); scrollTo(id); }}>{label}<ArrowUpRight size={16}/></button>)}</div>}

    <main id="top">
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `linear-gradient(90deg, rgba(8,9,10,.98) 0%, rgba(8,9,10,.68) 47%, rgba(8,9,10,.22)), url(${placeholderImages.lighthouse})` }} />
        <div className="hero-grain" /><div className="beam"><span /></div><div className="orb" />
        <div className="lighthouse"><LighthouseCanvas /></div>
        <div className="hero-copy"><p className="eyebrow">ISLAMABAD · PAKISTAN <span>•</span> EST. FOR THE MOMENT</p><h1>We turn visions<br/><i>into experiences.</i></h1><p className="hero-lede">Every moment has a story. We capture it through powerful photography, cinematic films and unforgettable creative experiences.</p><div className="hero-actions"><button className="button button-gold" onClick={() => scrollTo("#work")}>Explore our work <ArrowUpRight size={16}/></button><button className="text-link" onClick={() => scrollTo("#contact")}>Start a project <span>↗</span></button></div></div>
        <div className="hero-meta"><span>01 / 04</span><span>SCROLL TO DISCOVER <ChevronDown size={14}/></span></div>
      </section>

      <section className="intro section-pad"><div className="chapter-label">01 <span>THE APPROACH</span></div><div className="intro-grid"><h2 className="reveal">Every frame<br/><i>has a story.</i></h2><div className="intro-copy reveal"><p>We are an all-in-one production house for brands and events. A human-led team of photographers, cinematographers and producers shaping fleeting moments into work that lasts.</p><button className="text-link" onClick={() => scrollTo("#about")}>See how we work <span>↗</span></button></div></div><div className="marquee"><span>PHOTOGRAPHY — CINEMATOGRAPHY — EVENT PRODUCTION — BRAND FILMS — </span><span>PHOTOGRAPHY — CINEMATOGRAPHY — EVENT PRODUCTION — BRAND FILMS — </span></div></section>

      <section id="services" className="services section-pad"><div className="chapter-label">02 <span>WHAT WE DO</span></div><div className="section-heading"><h2 className="reveal">Made for the<br/><i>moments between.</i></h2><p className="muted">From first light to final cut, we bring craft, clarity and care to every commission.</p></div><div className="service-list">{services.map(([num, title, desc, image]) => <article className="service-row" key={num}><span className="service-num">{num}</span><div className="service-image"><img loading="lazy" src={image} alt={`${title} temporary editorial placeholder`} /><span>PLACEHOLDER</span></div><div className="service-info"><h3>{title}</h3><p>{desc}</p></div><ArrowUpRight className="service-arrow" size={24}/></article>)}</div></section>

      <section id="work" className="work section-pad"><div className="chapter-label">03 <span>SELECTED WORK</span></div><div className="section-heading"><h2 className="reveal">The work<br/><i>speaks first.</i></h2><div className="filters">{["All work", "Weddings", "Events", "Commercials", "Brand Films", "Product Photography", "Portraits"].map(item => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div></div><div className="project-grid">{visibleProjects.map(([category, title, image, note], i) => <article className={`project-card project-${i % 3}`} key={title}><div className="project-image"><img loading="lazy" src={image} alt={`${title} ${note}`} /><span className="project-note">{note}</span><button aria-label={`Open ${title}`}><Plus size={18}/></button></div><div className="project-meta"><span>{category}</span><strong>{title}</strong></div></article>)}</div></section>

      <section className="showreel"><div className="showreel-image" style={{ backgroundImage: `url(${placeholderImages.camera})` }}/><div className="showreel-overlay"/><div className="showreel-content"><p className="eyebrow">04 · THE SHOWREEL</p><h2>Visual stories.<br/><i>Unforgettable moments.</i></h2><button className="play-button" onClick={() => setVideoPlaying(!videoPlaying)}>{videoPlaying ? <span className="pause-lines">Ⅱ</span> : <Play fill="currentColor"/>}<span>{videoPlaying ? "Pause placeholder" : "Play placeholder reel"}</span></button><div className="video-controls"><div className="progress"><span style={{ width: videoPlaying ? "38%" : "0%" }}/></div><button onClick={() => setMuted(!muted)} aria-label="Toggle sound">{muted ? <VolumeX size={16}/> : <Volume2 size={16}/>}</button><small>SHOWREEL PLACEHOLDER · 00:00 / 01:24</small></div></div></section>

      <section id="about" className="about section-pad"><div className="chapter-label">05 <span>THE STUDIO</span></div><div className="about-grid"><div className="about-image reveal"><img loading="lazy" src={placeholderImages.event} alt="Behind-the-scenes placeholder for The Lighthouse Productions"/><span>BEHIND THE SCENES · PLACEHOLDER</span></div><div className="about-copy"><h2 className="reveal">We see stories<br/><i>differently.</i></h2><p className="reveal">The Lighthouse Productions is a creative production company dedicated to capturing meaningful moments and producing powerful visual stories. We care about the details, the atmosphere and the feeling a frame leaves behind.</p><div className="about-signature">TL<span>—</span>01<br/><small>HUMAN-LED<br/>PRODUCTION</small></div></div></div></section>

      <section className="process section-pad"><div className="chapter-label">06 <span>OUR PROCESS</span></div><div className="process-grid"><div><h2 className="reveal">From first thought<br/><i>to final frame.</i></h2><p className="muted">A clear, collaborative process keeps the creative focused and the work honest.</p></div><div className="process-steps">{process.map(([num, title, desc], i) => <button className={selectedProcess === i ? "process-step active" : "process-step"} key={num} onClick={() => setSelectedProcess(i)}><span>{num}</span><strong>{title}</strong><em>{selectedProcess === i ? desc : ""}</em><Plus size={16}/></button>)}</div></div></section>

      <section className="testimonial"><div className="chapter-label">07 <span>WORDS TO COME</span></div><blockquote>“The best stories are the ones<br/><i>you can feel.</i>”</blockquote><p>Verified client testimonials will live here.</p><span className="editable-note">EDITABLE PLACEHOLDER · NO TESTIMONIALS SUPPLIED</span></section>

      <section id="contact" className="contact section-pad"><div className="chapter-label">08 <span>LET’S TALK</span></div><div className="contact-grid"><div><h2 className="reveal">Let’s create<br/><i>something unforgettable.</i></h2><p className="muted">Have a moment, a launch or a story in mind? Tell us where to look.</p><div className="contact-links"><a href="https://www.instagram.com/lighthouse.prodductions/" target="_blank" rel="noreferrer"><Instagram size={16}/> @lighthouse.prodductions</a><a href="https://wa.me/" target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={15}/></a><span>Islamabad, Pakistan</span></div></div><form onSubmit={submitInquiry} className="inquiry-form">{sent ? <div className="form-success"><span>✦</span><h3>Message received.</h3><p>We’ll be in touch soon. Thank you for trusting us with the first frame.</p><button type="button" className="text-link" onClick={() => setSent(false)}>Send another note ↗</button></div> : <><div className="form-row"><label>Full name<input name="name" placeholder="Your name" /></label><label>Email<input name="email" type="email" placeholder="you@example.com" /></label></div><div className="form-row"><label>Phone / WhatsApp<input name="phone" placeholder="+92 ..." /></label><label>Service required<select name="service" defaultValue=""><option value="" disabled>Select one</option>{services.map(s => <option key={s[1]}>{s[1]}</option>)}</select></label></div><div className="form-row"><label>Event or project date<input name="date" type="date" /></label><label>Estimated budget<input name="budget" placeholder="Optional" /></label></div><label>Project details<textarea name="details" rows={4} placeholder="Tell us what you’re imagining..." /></label>{error && <p className="form-error">{error}</p>}<button className="button button-gold" type="submit">Send inquiry <ArrowUpRight size={16}/></button><small>We only use these details to respond to your inquiry.</small></>}</form></div></section>
    </main>
    <footer><div className="brand"><img className="brand-logo" src="/assets/branding/lighthouse-logo.png" alt="The Lighthouse Productions logo"/><span>THE LIGHTHOUSE<br/><em>PRODUCTIONS</em></span></div><span>Photography · Videography · Event Production</span><span>© 2026 The Lighthouse Productions</span></footer>
  </div>;
}
