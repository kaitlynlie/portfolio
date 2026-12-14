import { useState } from "react";
import styles from "./ClientWork.module.scss";
import clsx from "clsx";
import { clientwork, cccwebsite, lbowebsite, psgwebsite } from "./assets";
import { useWindowControls } from "./windows";

interface ClientWorkProps {
  onClose: () => void;
}

interface CaseStudy {
  title: string;
  nonprofit: string;
  platform: string;
  live?: string;
  date: string;
  overview: string[];
  problem: string[];
  solution: string[];
  results: string[];
  image?: string;
  testimonial?: string;
  testimonialAuthor?: string;
}

// a page of the document. uses Word 2003 default styles:
// Title / Subtitle / Heading 1 / Normal / List Bullet / Caption / Quote
function CaseStudyPage({ data }: { data: CaseStudy }) {
  return (
    <div className={styles.page}>
      <h1 className={styles.doctitle}>{data.title}</h1>
      <p className={styles.docsubtitle}>Web Design &amp; Development — Case Study</p>
      <p className={styles.docmeta}>
        {data.platform} · {data.date}
      </p>
      <hr className={styles.divider} />

      <div className={styles.docsection}>
        <h2>Overview</h2>
        {data.overview.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className={styles.docsection}>
        <h2>The Problem</h2>
        {data.problem.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      <div className={styles.docsection}>
        <h2>The Solution</h2>
        {data.solution.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>

      {data.image && (
  <div className={styles.docimage}>
    <img src={data.image} alt={data.title} />
    <p className={styles.caption}>Figure 1. {data.title} — Homepage</p>
  </div>
)}

      <div className={styles.docsection}>
        <h2>Results</h2>
        <ul>
          {data.results.map((r, i) => (
            <li key={i}>{r}</li>
          ))}
        </ul>
      </div>

      {data.testimonial && (
  <div className={styles.docsection}>
    <h2>Testimonial</h2>
    <blockquote className={styles.blockquote}>
      <p>"{data.testimonial}"</p>
      {data.testimonialAuthor && (
        <footer>{data.testimonialAuthor}</footer>
      )}
    </blockquote>
  </div>
)}

      {data.live && (
  <div className={styles.docsection}>
    <p>
      <a
        href={data.live}
        target="_blank"
        rel="noreferrer"
        className={styles.livelink}
      >
        Visit live website
      </a>
    </p>
  </div>
)}
    </div>
  );
}

// home view: a Word document that works as an index of the case studies
interface FileEntry {
  id: string;
  filename: string;
  title: string;
  nonprofit: string;
  platform: string;
  date: string;
}

function HomePage({ files, onOpen }: { files: FileEntry[]; onOpen: (id: string) => void }) {
  return (
    <div className={styles.page}>
      <h1 className={styles.doctitle}>Client Work</h1>
      <p className={styles.docsubtitle}>Nonprofit Web Design &amp; Development</p>
      <hr className={styles.divider} />

      <div className={styles.docsection}>
        <p>Select a case study below to open it.</p>
        <ul className={styles.indexlist}>
          {files.map((f) => (
            <li key={f.id}>
              <a
                href={`#${f.id}`}
                className={styles.livelink}
                onClick={(e) => {
                  e.preventDefault();
                  onOpen(f.id);
                }}
              >
                {f.title}
              </a>
              <span className={styles.indexmeta}>
        {f.nonprofit} · {f.platform} · {f.date}
      </span>
            </li>
          ))}
        </ul>
      </div>
      <span className={styles.caret} />
    </div>
  );
}

function Ruler() {
  return (
    <div className={styles.ruler}>
      <div className={styles.rulerpage}>
        <div className={styles.rmargin} />
        <div className={styles.rtext}>
          <span className={styles.marker}>
            <i className={styles.mtop} />
            <i className={styles.mbottom} />
          </span>
          {["", "1", "2", "3", "4"].map((n, i) => (
            <span key={i} className={styles.rinch}>
              {n}
            </span>
          ))}
        </div>
        <div className={styles.rmargin} />
      </div>
    </div>
  );
}

export default function ClientWork({ onClose }: ClientWorkProps) {
  const { position, size, windowRef, startDrag, startResize } = useWindowControls({
    initialPosition: { x: 140, y: 20 },
    initialSize: { width: 800, height: 600 },
    minWidth: 600,
    minHeight: 600,
  });

  const casesData: Record<string, CaseStudy> = {
        lightsbackon: {
  title: "Lights Back On",
  nonprofit: "Nonprofit — Community Resources & Support",
  platform: "Wix Editor",
  live: "https://lightsbackon.org",
  date: "2026",
  overview: [
    "Lights Back On is a Georgia nonprofit initiative connecting individuals and families experiencing housing instability, utility insecurity, and financial hardship with resources, referrals, and community support across Gwinnett, DeKalb, Fulton, and Cobb counties.",
    "I designed and developed a website focused on making essential support services easier to discover and navigate, helping visitors find relevant resources and understand how to access assistance.",
  ],
  problem: [
    "People experiencing financial hardship often face difficulty identifying which organizations provide the help they need, what services are available, and how to take the next step.",
    "The website needed to make resource discovery straightforward while serving as a central place for community information and support.",
  ],
  solution: [
    "I designed and built the website in Wix Editor, creating a resource-focused navigation experience that guides visitors toward relevant organizations and assistance.",
    "I developed CMS collections for organizations, partners, articles, and FAQs to make website content easier to manage and update.",
    "I also planned and structured supporting workflows using Airtable for requests and referrals, helping connect the website experience with the organization's internal processes.",
  ],
  results: [
    "Created a centralized online resource for individuals and families seeking assistance.",
    "Established CMS collections for organizations, partners, articles, and FAQs.",
    "Designed a resource-navigation experience focused on clarity and accessibility.",
    "Structured supporting request and referral workflows using Airtable.",
  ],
  image: lbowebsite,
  testimonial: "Working with Kaitlyn was an awesome experience. She took her time to understand what was needed for the website update project. We shared thoughts on colors and designs, and she even created a Google Drive for documents to be uploaded for both of us to see. She also created a Handoff Document for me to share with any other volunteers who work on projects with Lights Back On. She is also very thoughtful, considerate, and caring. Health issues were going on with me and my family, Kaitlyn had no problem rescheduling our meeting and making sure I was well and things were taken care of before we  solidified a rescheduled date and time. I appreciate the help and support she provided to us, as well as, Lights Back On, and look forward to working with her again in the near future.",
  testimonialAuthor: "George Young",
},
  covenanttocare: {
  title: "Covenant to Care for Children",
  nonprofit: "Nonprofit — Children's & Family Support",
  platform: "WordPress · Avada",
  live: "https://covenanttocare.org",
  date: "2026",
  overview: [
    "Covenant to Care for Children is a Connecticut nonprofit supporting children and families by connecting them with essential goods, community resources, and practical assistance.",
    "I redesigned and developed the organization's website to better communicate its mission, organize its programs and resources, and make it easier for visitors to learn how to support its work.",
  ],
  problem: [
    "The organization needed a clearer website experience that could communicate its impact, explain how it supports children and families, and help visitors find ways to get involved.",
    "The website also needed a more maintainable content structure so staff could update important information, directories, documents, and organizational content without relying on a developer for every change.",
  ],
  solution: [
    "I redesigned and developed the website using WordPress and Avada, creating a cohesive visual system with improved content hierarchy, navigation, and responsive layouts.",
    "I built custom content structures using Advanced Custom Fields and Custom Post Type UI, allowing staff to manage content such as community partners, staff profiles, newsletters, and financial documents.",
    "I developed a custom community partner directory organized by county, along with reusable components and dynamic content systems for impact statistics and homepage highlights.",
    "I also implemented custom CSS, JavaScript, and PHP functionality to extend the website beyond the limitations of the page builder while keeping frequently updated content accessible to staff.",
  ],
  results: [
    "Delivered a redesigned nonprofit website with improved navigation and content organization.",
    "Created an editable community partner directory organized by Connecticut county.",
    "Built custom content management systems for staff, newsletters, financial documents, and homepage highlights.",
    "Centralized impact statistics so staff can update figures without editing page layouts.",
    "Prepared the website for organizational handoff with an emphasis on staff-managed content.",
  ],
  image: cccwebsite,
  },
    projectsmile: {
      title: "Project Smile Global",
      nonprofit: "Nonprofit — Global Dental Health",
      platform: "Wix Studio",
      live: "https://projectsmileglobal.org",
      date: "2025",
      overview: [
        "Project Smile Global is a nonprofit dental organization connecting dental professionals, researchers, students, and communities through global chapters, outreach, education, and research.",
        "I designed and developed a new website that made the organization’s work easier to understand and explore while creating a flexible system for the team to manage chapters, events, members, and other content over time.",
        "The project combined visual design, responsive web development, CMS architecture, and custom functionality within Wix Studio.",
      ],
      problem: [
        "Project Smile Global needed a website that could better communicate the breadth of its work and make its growing collection of people, chapters, events, research, and outreach content easier to navigate.",
        "The organization’s content also needed to be manageable beyond the initial launch. Information such as board members, ambassadors, researchers, chapters, events, and alumni testimonials would need to change over time, so these sections needed a structure that could scale without requiring individual pages to be manually rebuilt.",
        "The new site needed to balance two goals: clearly communicating Project Smile Global’s mission to new visitors while giving the organization a flexible foundation for its growing global community.",
      ],
      solution: [
        "I redesigned and developed Project Smile Global's website around a clearer content structure that makes its mission, global chapters, events, research, and community easier to explore.",
        "The site was built in Wix Studio with a responsive design system and CMS-driven content, allowing the organization to manage frequently changing information such as team members, chapters, events, and testimonials without manually rebuilding pages.",
        "I also developed custom functionality for more interactive experiences, including an interactive chapter map, dynamic event and chapter pages, animated impact statistics, conditional content, and a collaborator logo marquee.",
        "The result was a website that combined a more cohesive visual identity with a scalable content system that the organization could continue maintaining after launch.",
      ],
      results: [
        "394 site sessions 30 days after launch.",
        "326 unique visitors 30 days after launch — up 59%.",
        "353 AI/search queries 30 days after launch — up 70%.",
      ],
      image: psgwebsite,
      testimonial:
        "From the very first conversation, Kaitlyn took the time to truly understand who we are, our mission, our values, and the communities we serve. She didn't just execute our brief, she brought forward thoughtful ideas that elevated how we present our work and tell our story visually. We wholeheartedly recommend Kaitlyn to any organization looking for a web designer who goes above and beyond.",
      testimonialAuthor: "— Project Smile Global Team",
    },
  };

  // derive file list from casesData so you never have to update two places
  const fileList = Object.entries(casesData).map(([id, data]) => ({
    id,
    filename: `${id.replace(/([A-Z])/g, "_$1").toLowerCase()}.doc`,
    title: data.title,
    nonprofit: data.nonprofit,
    platform: data.platform,
    date: data.date,
  }));

  type View = { type: "home" } | { type: "case"; id: string };

  const [history, setHistory] = useState<View[]>([{ type: "home" }]);
  const currentView = history[history.length - 1];
  const canGoBack = history.length > 1;

  const navigateTo = (view: View) => setHistory((prev) => [...prev, view]);
  const goBack = () => {
    if (!canGoBack) return;
    setHistory((prev) => prev.slice(0, -1));
  };

const windowTitle =
  currentView.type === "home"
    ? "Client Work.doc - Microsoft Word"
    : `${fileList.find((f) => f.id === currentView.id)?.title ?? "Document"}.doc - Microsoft Word`;

  return (
    <div
      ref={windowRef}
      className={styles.mail}
      style={{
        position: "absolute",
        left: position.x,
        top: position.y,
        width: size.width,
        height: size.height,
      }}
    >
      {/* TITLE BAR */}
      <div className={styles.header} onMouseDown={startDrag} style={{ cursor: "grab" }}>
        <div className={styles.leftheader}>
          <img src={clientwork} alt="client work" className={styles.titleicon} />
          <p>{windowTitle}</p>
        </div>

        <div className={clsx(styles.rightheader)}>
          <button onClick={onClose}>
            <div className={clsx(styles.left)} />
            <div className={clsx(styles.right)} />
          </button>
        </div>
      </div>

      {/* MENU BAR */}
      <div className={styles.menubar}>
        {["File", "Edit", "View", "Insert", "Format", "Tools", "Table", "Window", "Help"].map((item) => (
          <button key={item}>{item}</button>
        ))}
        <div className={styles.helpbox}>Type a question for help</div>
      </div>

      {/* STANDARD TOOLBAR */}
      <div className={styles.toolbar}>
        <span className={styles.grip} />
        <button
          onClick={goBack}
          disabled={!canGoBack}
          className={clsx(styles.backbtn, !canGoBack && styles.disabled)}
          title="Back"
        >
          ◀ Back
        </button>
        <span className={styles.toolbardivider} />
        <button title="New Blank Document">📄</button>
        <button title="Open">📂</button>
        <button title="Save">💾</button>
        <span className={styles.toolbardivider} />
        <button title="Print">🖨️</button>
        <button title="Print Preview">🔍</button>
        <span className={styles.toolbardivider} />
        <button title="Cut">✂️</button>
        <button title="Copy">📋</button>
        <button title="Undo">↶</button>
        <button title="Redo">↷</button>
        <span className={styles.toolbardivider} />
        <select className={styles.zoomselect} defaultValue="100%">
          <option>100%</option>
          <option>75%</option>
          <option>150%</option>
        </select>
      </div>

      {/* FORMATTING TOOLBAR */}
      <div className={styles.toolbar}>
        <span className={styles.grip} />
        <select className={styles.styleselect} defaultValue="Normal">
          <option>Normal</option>
          <option>Heading 1</option>
          <option>Heading 2</option>
          <option>Title</option>
        </select>
        <select className={styles.fontselect} defaultValue="Times New Roman">
          <option>Times New Roman</option>
          <option>Arial</option>
          <option>Courier New</option>
        </select>
        <select className={styles.fontsize} defaultValue="12">
          <option>10</option>
          <option>11</option>
          <option>12</option>
          <option>14</option>
        </select>
        <span className={styles.toolbardivider} />
        <button className={styles.bold} title="Bold">B</button>
        <button className={styles.italic} title="Italic">I</button>
        <button className={styles.underline} title="Underline">U</button>
        <span className={styles.toolbardivider} />
        <button className={clsx(styles.align, styles.alignleft)} title="Align Left"><i /><i /><i /><i /></button>
        <button className={clsx(styles.align, styles.aligncenter)} title="Center"><i /><i /><i /><i /></button>
        <button className={clsx(styles.align, styles.alignright)} title="Align Right"><i /><i /><i /><i /></button>
        <button className={clsx(styles.align, styles.alignjustify)} title="Justify"><i /><i /><i /><i /></button>
        <span className={styles.toolbardivider} />
        <button title="Bullets">•≡</button>
        <button title="Numbering">1≡</button>
      </div>

      {/* WORKSPACE: ruler + page on the left, task pane on the right (home only) */}
      <div className={styles.workspace}>
        <div className={styles.docarea}>
          <Ruler />
          <div className={styles.docscroll}>
            {currentView.type === "home" && (
              <HomePage files={fileList} onOpen={(id) => navigateTo({ type: "case", id })} />
            )}
            {currentView.type === "case" && casesData[currentView.id] && (
              <CaseStudyPage data={casesData[currentView.id]} />
            )}
          </div>
        </div>

      </div>

      {/* VIEW BUTTONS + STATUS BAR */}
      <div className={styles.viewbar}>
        <button title="Normal View">▭</button>
        <button title="Web Layout View">◫</button>
        <button className={styles.activeview} title="Print Layout View">▤</button>
        <button title="Outline View">☰</button>
      </div>
      <div className={styles.statusbar}>
        <span className={styles.cell}>Page 1</span>
        <span className={styles.cell}>Sec 1</span>
        <span className={styles.cell}>1/1</span>
        <span className={styles.cell}>At 1"</span>
        <span className={styles.cell}>Ln 1</span>
        <span className={styles.cell}>Col 1</span>
        <span className={styles.spacer} />
        <span className={clsx(styles.cell, styles.dim)}>REC</span>
        <span className={clsx(styles.cell, styles.dim)}>TRK</span>
        <span className={clsx(styles.cell, styles.dim)}>EXT</span>
        <span className={clsx(styles.cell, styles.dim)}>OVR</span>
      </div>

      <div className={clsx(styles.resizeHandle, styles.right)} onMouseDown={(e) => startResize(e, "right")} />
      <div className={clsx(styles.resizeHandle, styles.bottom)} onMouseDown={(e) => startResize(e, "bottom")} />
      <div className={clsx(styles.resizeHandle, styles.corner)} onMouseDown={(e) => startResize(e, "corner")} />
    </div>
  );
}