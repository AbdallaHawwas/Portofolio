import ContactForm from "./ContactForm.jsx";
import React, { useEffect } from "react";
import Showcase, { Cover } from "./Showcase.jsx";
import { additional, featured, catalog, archiveNotes } from "./projects.js";

const github = "https://github.com/AbdallaHawwas";
const linkedin = "https://www.linkedin.com/in/abdullah-mustafa-hawwas-935667205/";
const cvLink = "https://wa.me/201096913514?text=Hi%20Abdullah%2C%20could%20you%20share%20your%20CV%3F";

function Arrow({ up = false }) {
  return <span aria-hidden="true">{up ? "↗" : "→"}</span>;
}

function ProjectLinks({ project }) {
  if (!project.links?.length) return null;
  return <div className="project-links">{project.links.map(({ label, href }) =>
    <a key={href} href={href}>{label} <Arrow up /></a>
  )}</div>;
}

function Artwork({ kind }) {
  const outer = { viewBox: "0 0 480 285", fill: "none", "aria-hidden": "true", focusable: "false" };
  if (kind === "mobile") return (
    <svg {...outer}>
      <defs>
        <pattern id="mobile-grid" width="25" height="25" patternUnits="userSpaceOnUse"><path d="M0 25V0h25" stroke="#54708a" strokeOpacity=".22" /></pattern>
      </defs>
      <rect width="480" height="285" fill="#192f40" /><rect width="480" height="285" fill="url(#mobile-grid)" />
      <path d="M102 142h276M239 30v225" stroke="#97cfff" strokeOpacity=".3" strokeDasharray="4 7"/>
      <rect x="121" y="54" width="107" height="177" rx="18" fill="#193748" stroke="#80d4ed" strokeWidth="2" />
      <rect x="252" y="54" width="107" height="177" rx="18" fill="#203b51" stroke="#bba7ff" strokeWidth="2" />
      <path d="M155 72h39M286 72h39" stroke="#a3b9cb" strokeLinecap="round" />
      <rect x="137" y="101" width="74" height="31" rx="5" fill="#2b5065" /><rect x="268" y="101" width="74" height="31" rx="5" fill="#3a4d68" />
      <path d="M146 112h25m-25 8h48m83-8h25m-25 8h48" stroke="#a3b9cb" strokeLinecap="round" />
      <path d="m157 168 9 9 18-18m104 9 9 9 18-18" stroke="#d9ff72" strokeWidth="3" strokeLinecap="round" />
      <text x="175" y="205" textAnchor="middle" fill="#c3ddec">ANDROID</text><text x="305" y="205" textAnchor="middle" fill="#d6cbfa">IOS</text>
    </svg>
  );
  if (kind === "migration") return (
    <svg {...outer}>
      <defs><pattern id="migrate-grid" width="22" height="22" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#a98df3" fillOpacity=".31" /></pattern></defs>
      <rect width="480" height="285" fill="#302440"/><rect width="480" height="285" fill="url(#migrate-grid)" />
      <path d="M109 142h262m-131 0v56" stroke="#b49ded" strokeWidth="2" strokeDasharray="5 6" />
      <rect x="57" y="106" width="120" height="72" rx="12" fill="#423252" stroke="#9b78c7" />
      <rect x="301" y="106" width="120" height="72" rx="12" fill="#59437b" stroke="#ceb6ff" />
      <rect x="184" y="191" width="112" height="41" rx="8" fill="#3e3150" stroke="#9b78c7" />
      <path d="M199 141h82m-11-9 11 9-11 9" stroke="#d9ff72" strokeWidth="2" strokeLinecap="round" />
      <text x="117" y="148" textAnchor="middle" fill="#e7ddf4">ZEND</text><text x="360" y="148" textAnchor="middle" fill="#f1eaff">LARAVEL</text>
      <text x="240" y="216" textAnchor="middle" fill="#e1d3ed">BOOKING API</text>
    </svg>
  );
  return (
    <svg {...outer}>
      <rect width="480" height="285" fill="#203b31" />
      <path d="m0 52 125 68 177-99 178 72M0 164l137 72 207-103 136 49M140 0l20 285M366 0l39 285M55 0l70 119L0 257m480-11-136-113-42-112-76 264" stroke="#97bd9b" strokeOpacity=".34" strokeWidth="2" />
      <path d="m0 106 126 14 35 115 183-102 57 152" stroke="#c4de7d" strokeWidth="2" strokeDasharray="5 7"/>
      <circle cx="126" cy="106" r="16" fill="#d9ff72" /><path d="m129 97-8 10h6l-3 9 9-12h-6z" fill="#203b31"/>
      <circle cx="343" cy="121" r="16" fill="#d9ff72" /><path d="m346 112-8 10h6l-3 9 9-12h-6z" fill="#203b31"/>
      <rect x="177" y="65" width="123" height="155" rx="15" fill="#1c3029" stroke="#d9ff72" strokeWidth="2"/>
      <path d="M200 100v-11h12m52 0h12v11m-76 52v12h12m52 0h12v-12" stroke="#d9ff72" strokeWidth="2"/>
      <path d="M211 102h17v17h-17zm38 0h17v17h-17zm-38 35h17v17h-17zm34-7h9v9h-9zm13 14h8v10h-8zm-17 4h12v6h-12z" stroke="#e2ebde" strokeWidth="2"/>
      <text x="240" y="191" textAnchor="middle" fill="#d9ff72">SCAN TO RENT</text>
    </svg>
  );
}

function CaseCard({ project }) {
  return <article className="case-card" id={"project-" + project.id}>
    <div className={"case-art " + project.art}>
      <span className="art-label">ILLUSTRATION</span>
      <Artwork kind={project.art} />
      <span className="art-index">{project.marker} / 03</span>
    </div>
    <div className="case-body">
      <p className="overline">{project.kind}</p>
      <h3>{project.name}</h3>
      <p className="case-summary">{project.summary}</p>
      <ul className="tags" aria-label="Technologies">
        {project.stack.map(tech => <li key={tech}>{tech}</li>)}
      </ul>
      <StudyLink project={project}/>
    </div>
  </article>;
}

const base = import.meta.env.BASE_URL;
const url = project => base + "projects/" + project.id + "/";

function StudyLink({project}) {
  return <a className="study-link" href={url(project)}>View project <span className="sr-only">{project.name}</span> <Arrow/></a>;
}

function Detail({project:p}) {
  const next=catalog[(catalog.indexOf(p)+1)%catalog.length];
  const [flow,detail]=archiveNotes[p.id] || [p.contribution || p.flow,p.decision || p.detail];
  return <main className="wrap study">
    <a href={base+"#project-"+p.id}>← All work</a>
    <p className="overline">{p.source || "Case study"} / {p.kind}</p>
    <h1>{p.name}</h1>
    <p className="lead">{p.description || p.summary}</p>
    <div className="notes">
      <section><h2>{p.art?"My contribution":"How it works"}</h2><p>{flow}</p></section>
      <section><h2>{p.art?"Technical decision":"Project details"}</h2><p>{detail}</p></section>
    </div>
    {p.art?<figure className={"case-art "+p.art}><Artwork kind={p.art}/><figcaption>Workflow illustration</figcaption></figure>:<Showcase id={p.id}/>}
    <ProjectLinks project={p}/>
    <footer><a href={base+"#projects"}>Project index</a><a href={url(next)}>Next · {next.name} <Arrow/></a></footer>
  </main>
}

export default function App() {
  const slug=window.location.pathname.match(/\/projects\/([\w-]+)\/?$/)?.[1];
  const selected=catalog.find(p=>p.id===slug);
  useEffect(() => {
    const legacy = new URLSearchParams(location.search).get("legacy-project");
    if (legacy !== null) {
      const aliases = new Map([
        ["power-bank-rental-platform","powerfull"],
        ["legacy-booking-api-migration","octopuspro"],
        ["vehicle-rental-booking-platform","vehicle-renting-system"],
      ]);
      const match=catalog.find(p=>p.id===(aliases.get(legacy)||legacy));
      location.replace(match?url(match):base+"#case-studies");
      return;
    }
    if(selected)document.title=selected.name+" | Abdullah Hawwas";
    else document.getElementById(location.hash.slice(1))?.scrollIntoView();
  }, [selected]);
  if(selected)return <Detail project={selected}/>;

  const sections = [
    ["#case-studies", "Case studies"],
    ["#projects", "More work"],
    ["#contact", "Contact"],
  ];
  return (
    <>
      <a className="skip-link" href="#content">Skip to content</a>
      <header className="site-header wrap">
        <a className="brand" href="#">
          <span className="monogram" aria-hidden="true">AH<span>.</span></span>
          <span>Abdullah Hawwas</span>
        </a>
        <nav aria-label="Main navigation">
          {sections.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
      </header>
      <main id="content">
        <section className="hero wrap" aria-labelledby="intro-title">
          <div className="hero-main">
            <div className="intro-label"><span aria-hidden="true" /> SOFTWARE ENGINEER / EGYPT</div>
            <h1 id="intro-title">Senior PHP &amp;<br />Laravel Engineer<span>.</span></h1>
            <p>I build booking, rental, and business systems, from the Laravel API to the screens people use.</p>
            <div className="hero-actions">
              <a className="button primary" href="#case-studies">View case studies <Arrow /></a>
              <a className="button secondary" href="#contact">Request my CV <Arrow up /></a>
            </div>
          </div>
          <aside className="technical-card" aria-label="Technical focus">
            <div className="tech-top"><span>THE STACK</span><span>AH / 01</span></div>
            <div className="technical-lines">
              <div><span>01</span><p>PHP <em>/</em> Laravel</p></div>
              <div><span>02</span><p>MySQL <em>/</em> Redis</p></div>
              <div><span>03</span><p>Vue <em>/</em> Nuxt <em>/</em> Ionic</p></div>
            </div>
            <a href={github + "/IMS-API"}>Browse a Laravel demo API <Arrow up /></a>
          </aside>
        </section>
        <section className="section wrap" id="case-studies" aria-labelledby="case-heading">
          <div className="section-heading">
            <div><p className="overline section-number">01 / SELECTED WORK</p><h2 id="case-heading">Case studies</h2></div>
            <p>Three projects and the technical decisions behind them.</p>
          </div>
          <div className="case-grid">{featured.map(project => <CaseCard key={project.id} project={project} />)}</div>
        </section>
        <section className="section wrap" id="projects" aria-labelledby="projects-heading">
          <div className="section-heading">
            <div><p className="overline section-number">02 / PROJECT INDEX</p><h2 id="projects-heading">More work</h2></div>
            <p>Client work, API exercises and interactive demos.</p>
          </div>
          <div className="project-list">
            {additional.map(project => (
              <article className="work-row" key={project.id} id={"project-" + project.id}>
                <a className="thumb" href={url(project)} aria-label={"Explore "+project.name}><Cover id={project.id}/></a>
                <div><p className="overline">{project.source} / {project.kind}</p><h3>{project.name}</h3></div>
                <div><p>{project.description}</p><StudyLink project={project}/></div>
              </article>
            ))}
          </div>
        </section>
        <section className="contact wrap" id="contact" aria-labelledby="contact-heading">
          <div className="contact-copy"><p className="overline">03 / CONTACT</p><h2 id="contact-heading">Let’s talk.</h2><p>Ask for my CV or get in touch about a project.</p>
          <div className="contact-actions">
            <a className="button accent" href={cvLink}>Request CV on WhatsApp <Arrow up /></a>
            <a href={linkedin}>LinkedIn <Arrow up /></a>
            <a href={github}>GitHub <Arrow up /></a>
          </div>
          </div>
          <ContactForm />
        </section>
      </main>
      <footer className="site-footer wrap"><span>Abdullah Hawwas</span><a href="#">Back to top ↑</a></footer>
    </>
  );
}
