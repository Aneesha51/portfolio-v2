'use client'; // needed because the page uses effects (scroll reveal, spotlight, rotating word)

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";

/* ---------- Content: edit text here, not in the markup ---------- */
const WORDS = ['web apps', 'mobile apps', 'Java systems', 'clean interfaces'];
const TECH = ['Java', 'JavaScript', 'React', 'React Native', 'Expo', 'Next.js', 'Tailwind CSS', 'Firebase', 'Firestore', 'Agile'];
const SKILLS = [
  { title: 'Web development', text: 'Responsive apps with React, Next.js, Tailwind CSS and Firebase.', span: 'md:col-span-3' },
  { title: 'Mobile development', text: 'Cross-platform apps with React Native and Expo.', span: 'md:col-span-3' },
  { title: 'Java development', text: 'Robust, maintainable applications.', span: 'md:col-span-2' },
  { title: 'Agile and SDLC', text: 'Comfortable at every stage of delivery.', span: 'md:col-span-2' },
  { title: 'Problem solving', text: 'Strong analytical skills.', span: 'md:col-span-2' },
];
const PROJECTS = [
  { title: 'Goomi Driver Delivery App', desc: 'A mobile app that helps drivers manage their deliveries.', tags: ['Next.js', 'Expo', 'Firebase', 'Firestore'], mock: 'list', href: '#' },
  { title: 'HRT Security App', desc: 'A personal safety app with emergency alerts and live tracking.', tags: ['React Native', 'Expo', 'Firebase'], mock: 'alert', href: '#' },
  { title: 'HRT Security Dashboard', desc: 'A web dashboard for community security monitoring, with data charts and user management.', tags: ['Next.js', 'Firestore', 'Firebase Auth'], mock: 'dash', href: '#' },
];

/* ---------- Small pieces ---------- */
function Mockup({ type }) {
  if (type === 'alert')
    return (
      <div className="phone items-center">
        <div className="blk w-full h-16" />
        <div className="neon w-14 h-14 rounded-full mt-2 shadow-[0_0_30px_#22D3EE88]" />
        <div className="bar w-3/4 mt-auto" />
      </div>
    );
  if (type === 'dash')
    return (
      <div className="w-64 rounded-xl border border-white/25 bg-[#080A14] p-3 space-y-2 shadow-[0_0_40px_rgba(34,211,238,.2)]">
        <div className="flex gap-2"><div className="blk h-9 flex-1" /><div className="blk h-9 flex-1" /><div className="blk h-9 flex-1" /></div>
        <div className="flex items-end gap-1.5 h-16">
          <div className="flex-1 bg-white/10 h-1/3 rounded-sm" /><div className="flex-1 bg-white/10 h-2/3 rounded-sm" />
          <div className="neon flex-1 h-full rounded-sm" /><div className="flex-1 bg-white/10 h-1/2 rounded-sm" /><div className="neon flex-1 h-3/4 rounded-sm" />
        </div>
        <div className="bar" /><div className="bar w-2/3" />
      </div>
    );
  return (
    <div className="phone">
      <div className="bar neon w-3/5" /><div className="blk h-10" /><div className="blk h-10" /><div className="blk h-10" /><div className="bar w-1/2 mt-auto" />
    </div>
  );
}

const MOCK_LABEL = { list: 'driver app with a list of deliveries', alert: 'safety app with an alert button', dash: 'web dashboard with charts' };

export default function Home() {
  const [wordIndex, setWordIndex] = useState(0);
  const progressRef = useRef(null);
  const EMAIL = 'aneeshrangan51@gmail.com';


  useEffect(() => {
    // Fade sections in as they scroll into view
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    document.querySelectorAll('.reveal').forEach((el) => io.observe(el));
    document.documentElement.classList.add('reveal-ready');

    // Cursor-following spotlight on glass panels
    const onMove = (e) => {
      const p = e.target.closest?.('.panel');
      if (!p) return;
      const r = p.getBoundingClientRect();
      p.style.setProperty('--mx', `${e.clientX - r.left}px`);
      p.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    document.addEventListener('pointermove', onMove);

    // Scroll progress bar
    const onScroll = () => {
      const h = document.documentElement;
      if (progressRef.current) progressRef.current.style.width = `${(h.scrollTop / (h.scrollHeight - h.clientHeight)) * 100}%`;
    };
    addEventListener('scroll', onScroll, { passive: true });

    // Rotating hero phrase (skipped when the visitor prefers reduced motion)
    let timer;
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      timer = setInterval(() => setWordIndex((i) => (i + 1) % WORDS.length), 2600);

    return () => { io.disconnect(); document.documentElement.classList.remove('reveal-ready'); document.removeEventListener('pointermove', onMove); removeEventListener('scroll', onScroll); clearInterval(timer); };
  }, []);

  return (
    <>
      <div id="progress" ref={progressRef} />
      <div className="grid-bg" />
      <div className="glow glow-a" />
      <div className="glow glow-b" />

      {/* NAV: floating glass pill */}
      <header className="fixed top-4 inset-x-0 z-50 px-4">
        <nav className="nav-pill max-w-3xl mx-auto h-14 px-5 rounded-full flex items-center justify-between" aria-label="Main">
          <a href="#top" className="f-display font-semibold">AR<span className="c-cyan">.</span></a>
          <ul className="c-mist flex gap-3 sm:gap-7 text-xs sm:text-sm">
            <li><a className="hover:text-white transition-colors" href="#about">About</a></li>
            <li><a className="hover:text-white transition-colors" href="#skills">Skills</a></li>
            <li><a className="hover:text-white transition-colors" href="#projects">Projects</a></li>
            <li><a className="hover:text-white transition-colors" href="https://www.dropbox.com/scl/fi/xo1emy32j5cpaoo2ws7cf/Aneesha_Rangan_CV-2026.pdf?rlkey=bah4vmjti7p1yr38iq4ibrykn&st=4ye83duc&dl=0" target='_blank'>Cv</a></li>
          </ul>
          <a href="#contact" className="b-edge border text-sm px-4 py-1.5 rounded-full btn-ghost">Contact</a>
        </nav>
      </header>

      <main id="top">
        {/* HERO */}
        <section className="min-h-screen flex items-center pt-24 pb-12">
          <div className="max-w-6xl mx-auto px-6 grid lg:grid-cols-[1.3fr_1fr] gap-14 items-center w-full">
            <div>
              <p className="pill fade-in c-mist inline-flex items-center gap-2 text-sm px-3 py-1 rounded-full">
                <span className="neon w-2 h-2 rounded-full animate-pulse" /> Open to new opportunities
              </p>
              <h1 className="f-display font-bold tracking-tight leading-[1.02] text-5xl sm:text-7xl mt-6">
                <span className="rise"><span>Aneesha</span></span>
                <span className="rise"><span className="grad">Ashwari Rangan</span></span>
              </h1>
              <p className="fade-in f-display mt-7 text-xl sm:text-2xl text-white/90">
                Developer building <span key={wordIndex} className="word c-cyan">{WORDS[wordIndex]}</span><span className="cursor ml-1" />
              </p>
              <p className="fade-in c-mist mt-5 max-w-xl leading-relaxed">
                I turn designs into fast, user-friendly web and mobile products with React, React Native and Java.
              </p>
              <div className="fade-in mt-9 flex flex-wrap gap-4">
                <a href="#projects" className="btn btn-main">View projects</a>
                <a href="#contact" className="btn btn-ghost">Get in touch</a>
              </div>
            </div>

            {/* Right column: photo with waving hand + profile card */}
            <div className="flex flex-col items-center gap-6 w-full">
              <div className="fade-in relative w-52 sm:w-60 lg:w-64">
                <div className="bubble f-display absolute -top-2 -left-4 sm:-left-8 z-10 px-4 py-2 rounded-2xl rounded-bl-sm text-sm">{"Hi, I'm Aneesha!"}</div>
                <div className="float relative">
                  <div className="neon absolute inset-0 rounded-full blur-2xl opacity-50" />
                  <div className="neon relative rounded-full p-[3px]">
                    <Image src="/Aneesha.jpeg" alt="Aneesha Ashwari Rangan" width={600} height={600} priority className="rounded-full w-full aspect-square object-cover" />
                  </div>
                  <span className="wave-hand absolute -bottom-1 right-0 sm:-right-2 text-4xl sm:text-5xl select-none" aria-hidden="true">👋</span>
                </div>
              </div>

              <div className="panel fade-in f-mono text-sm w-full max-w-sm" aria-label="Profile summary">
                <div className="b-edge flex gap-2 px-4 py-3 border-b">
                  <i className="w-3 h-3 rounded-full bg-white/15" /><i className="w-3 h-3 rounded-full bg-white/15" /><i className="w-3 h-3 rounded-full bg-white/15" />
                  <span className="c-mist ml-3 text-xs">profile.js</span>
                </div>
                <pre className="p-5 leading-7 overflow-x-auto"><code>
{`const aneesha = {
  role: `}<span className="c-cyan">&quot;Developer&quot;</span>{`,
  web: [`}<span className="c-cyan">&quot;React&quot;</span>, <span className="c-cyan">&quot;Next.js&quot;</span>, <span className="c-cyan">&quot;Tailwind&quot;</span>{`],
  mobile: [`}<span className="c-cyan">&quot;React Native&quot;</span>, <span className="c-cyan">&quot;Expo&quot;</span>{`],
  backend: [`}<span className="c-cyan">&quot;Java&quot;</span>, <span className="c-cyan">&quot;Firebase&quot;</span>{`],
  works: `}<span className="c-cyan">&quot;Agile&quot;</span>{`,
  ready: `}<span className="c-violet">true</span>{`
};`}</code></pre>
              </div>
            </div>
          </div>
        </section>

        {/* TECH MARQUEE (list is doubled so the loop is seamless) */}
        <div className="b-edge border-y py-5 overflow-hidden c-mist f-display text-lg" aria-hidden="true">
          <div className="marquee">
            {[...TECH, ...TECH].map((t, i) => <span key={i} className="px-6 whitespace-nowrap">{t}</span>)}
          </div>
        </div>

        {/* ABOUT */}
        <section id="about" className="py-28">
          <div className="reveal max-w-6xl mx-auto px-6 grid md:grid-cols-[1fr_1.7fr] gap-10">
            <h2 className="f-display text-4xl font-semibold tracking-tight">About me</h2>
            <div className="c-mist space-y-5 leading-relaxed max-w-prose text-lg">
              <p>I love creating user-friendly, responsive web and mobile apps, and turning ideas into smooth digital experiences with Java, JavaScript, React, React Native (Expo), Tailwind CSS, Firebase and Next.js.</p>
              <p>I have worked across the full software development life cycle and do my best work in Agile teams. I value clear communication, teamwork and learning something new every week.</p>
              <p>Away from the keyboard, I follow new design trends and try out new technologies. My goal is simple: build digital products that make a real difference.</p>
            </div>
          </div>
        </section>

        {/* SKILLS: bento grid */}
        <section id="skills" className="pb-28">
          <div className="reveal max-w-6xl mx-auto px-6">
            <h2 className="f-display text-4xl font-semibold tracking-tight mb-10">What I do</h2>
            <div className="grid md:grid-cols-6 gap-4">
              {SKILLS.map((s) => (
                <div key={s.title} className={`panel p-7 ${s.span}`}>
                  <h3 className="f-display text-xl font-semibold">{s.title}</h3>
                  <p className="c-mist mt-2">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="pb-28">
          <div className="max-w-6xl mx-auto px-6">
            <h2 className="reveal f-display text-4xl font-semibold tracking-tight mb-10">Projects</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {PROJECTS.map((p, i) => (
                <article key={p.title} className={`panel lift reveal flex flex-col ${i === 2 ? 'md:col-span-2 lg:col-span-1' : ''}`}>
                  <div className="h-60 flex items-center justify-center" role="img" aria-label={`Mockup of a ${MOCK_LABEL[p.mock]}`}>
                    <Mockup type={p.mock} />
                  </div>
                  <div className="p-6 pt-2 flex flex-col flex-1">
                    <h3 className="f-display text-xl font-semibold">{p.title}</h3>
                    <p className="c-mist mt-2">{p.desc}</p>
                    <ul className="f-mono mt-4 flex flex-wrap gap-2 text-xs">
                      {p.tags.map((t) => <li key={t} className="b-edge c-cyan border px-3 py-1 rounded-full">{t}</li>)}
                    </ul>
                    <a className="btn btn-ghost mt-6 self-start text-sm">Private Project</a>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT: replace the email address with your own */}
        <section id="contact" className="pb-28">
          <div className="reveal max-w-4xl mx-auto px-6">
            <div className="panel p-10 sm:p-16 text-center">
              <h2 className="f-display text-4xl sm:text-5xl font-semibold tracking-tight">{"Let's build "}<span className="grad">something great</span></h2>
              <p className="c-mist mt-5 text-lg max-w-xl mx-auto">{"I'm open to developer roles and interesting projects. Send me a message and I'll reply soon."}</p>
              <div className="mt-9 flex flex-wrap justify-center gap-4">
                {/* Opens Gmail's compose window in a new tab, so it works without a desktop mail app */}
                <a href={`https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}&su=Hello%20Aneesha`} target="_blank" rel="noopener noreferrer" className="btn btn-main">Email me</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="b-edge c-mist border-t py-8 text-sm">
  <div className="mx-auto flex max-w-7xl flex-col items-center 
                  justify-between gap-4 px-6 md:flex-row">

    {/* Copyright */}
    <div className="text-center md:text-left">
      &copy;{" "}
      <span suppressHydrationWarning>
        {new Date().getFullYear()}
      </span>{" "}
      Aneesha Ashwari Rangan. All rights reserved.
    </div>

    {/* Social Links */}
    <div className="flex items-center justify-center gap-6">
      <a
        href="https://github.com/Aneesha51"
        target="_blank"
        rel="noopener noreferrer"
        className="transition-colors duration-300 hover:text-[#22D3EE]"
      >
       <FontAwesomeIcon icon={faGithub} size="2x" />
      </a>

      <a
        href="https://www.linkedin.com/in/aneesha-rangan-41b171196/"
        target='_blank'
        
        className="transition-colors duration-300 hover:text-[#22D3EE]"
      >
        <FontAwesomeIcon icon={faLinkedin} size="2x" />
      </a>

    </div>

  </div>
</footer>
    </>
  );
}
