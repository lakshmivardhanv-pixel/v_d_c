import { writeFileSync } from "node:fs";

const campusNav = [
  ["Home", "bengaluru.html"],
  ["Makerspace", "makerspace.html"],
  ["E-Club", "eclub.html"],
  ["Events", "events.html"],
  ["Ventures", "ventures.html"],
  ["People", "people.html"],
  ["Impact", "bengaluru-impact.html"],
  ["Facilities", "facilities.html"],
  ["Media", "media.html"],
  ["Get Involved", "get-involved.html"],
];

const shell = ({ title, body, campus = false, landing = false, pageClass = "", currentHref = "" }) => `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${title} | VDC</title>
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=DM+Sans:ital,wght@0,300;0,400;0,500;1,400&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
    <link rel="stylesheet" href="styles.css" />
  </head>
  <body class="${pageClass}">
    <div class="cursor cursor-ring" aria-hidden="true"><span>VIEW</span></div>
    <div class="cursor cursor-dot" aria-hidden="true"></div>
    ${header({ landing, campus })}
    ${campus ? campusTabs(title, currentHref) : ""}
    <main>${body}</main>
    ${footer({ landing, campus })}
    ${modals()}
    <canvas class="confetti" aria-hidden="true"></canvas>
    <script src="script.js"></script>
  </body>
</html>`;

function header({ landing = false, campus = false } = {}) {
  const aboutLinks = campus ? [["About VDC", "about.html"], ["Impact", "impact.html"], ["News", "news.html"], ["Contact", "contact.html"]] : [["About VDC", "about.html"], ["Impact", "impact.html"], ["News", "news.html"]];
  return `<header class="site-nav" data-nav>
    <a class="brand" href="index.html"><span class="brand-mark">V</span><span>VDC</span></a>
    <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span><span></span></button>
    <nav class="desktop-nav" aria-label="Primary navigation">
      ${dropdown("About", aboutLinks)}
      ${dropdown("Programmes", [["Pre-Incubation", "programmes.html#pre-incubation"], ["Incubation", "programmes.html#incubation"]])}
      <a href="funding.html">Funding</a>
      ${dropdown("Campuses", [["Campus Selector", "campuses.html"], ["Bengaluru", "bengaluru.html"], ["Compare Campuses", "campuses.html#compare"]])}
      ${dropdown("Bengaluru", campusNav, true)}
      ${campus ? `<a href="contact.html">Contact</a>` : ""}
    </nav>
    ${campus ? `<a class="button button-primary magnetic" href="contact.html">Apply Now</a>` : ""}
  </header>
  <nav class="mobile-menu" aria-label="Mobile navigation">
    <a href="about.html">About</a><a href="programmes.html">Programmes</a><a href="funding.html">Funding</a><a href="campuses.html">Campuses</a><a href="bengaluru.html">Bengaluru</a>${campus ? `<a href="contact.html">Contact</a>` : ""}
  </nav>`;
}

function dropdown(label, links, wide = false) {
  return `<div class="nav-group"><button type="button">${label}</button><div class="nav-dropdown ${wide ? "wide" : ""}">${links.map(([name, href]) => `<a href="${href}">${name}</a>`).join("")}</div></div>`;
}

function campusTabs(title, currentHref = "") {
  return `<nav class="campus-nav">${campusNav.map(([name, href]) => {
    const active = currentHref ? href === currentHref : title.toLowerCase().includes(name.toLowerCase().split(" ")[0]);
    return `<a class="${active ? "active" : ""}" href="${href}">${name}</a>`;
  }).join("")}</nav>`;
}

function footer({ landing = false, campus = false } = {}) {
  const links = landing ? `<a href="bengaluru.html">Bengaluru</a><a href="campuses.html">Campus 2</a><a href="campuses.html">Campus 3</a><a href="#">LinkedIn</a><a href="#">Instagram</a>` : campus ? `<a href="about.html">About</a><a href="programmes.html">Programmes</a><a href="bengaluru.html">Bengaluru</a><a href="contact.html">Contact</a>` : `<a href="about.html">About</a><a href="programmes.html">Programmes</a><a href="bengaluru.html">Bengaluru</a>`;
  return `<footer class="footer"><div><strong>VDC</strong><p>Three campuses. One mission.</p></div><nav>${links}</nav></footer>`;
}

function modals() {
  return `<div class="modal" data-video-modal aria-hidden="true"><button class="modal-close" type="button">Close</button><div class="modal-player"><div class="modal-caption">Campus footage coming soon</div><video controls poster="https://picsum.photos/seed/vdc-story/1200/700"><source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" /></video></div></div>
  <div class="path-modal" data-path-modal aria-hidden="true"><div class="path-card"><button type="button" data-path-close>Close</button><h2>Start your journey</h2><a href="programmes.html#pre-incubation">I have an idea</a><a href="programmes.html#incubation">I'm building a startup</a><a href="makerspace.html">I want to make things</a><a href="eclub.html">I want community</a></div></div>`;
}

const hero = ({ label, title, copy, primary = ["Explore", "#"], secondary = ["Watch Story", "#"], video = false, visual = label, showSecondary = false }) => {
  const key = slug(visual);
  const layout = heroLayout(key);
  return `<section class="${video ? "video-hero" : "hero"} hero-${key} hero-layout-${layout}">
  ${video ? `<video autoplay muted loop playsinline poster="https://picsum.photos/seed/${slug(label)}/1600/900"><source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" /></video><div class="video-overlay"></div>` : `<canvas id="particleCanvas" aria-hidden="true"></canvas><div class="grain" aria-hidden="true"></div>`}
  <div class="hero-grid container">
    <div class="hero-copy reveal-left"><p class="eyebrow">${label}</p><h1>${title}</h1><p class="hero-lede">${copy}</p><div class="hero-actions"><a class="button button-primary magnetic" href="${primary[1]}">${primary[0]}</a>${showSecondary ? `<button class="button button-ghost magnetic" data-open-video type="button">${secondary[0]}</button>` : ""}</div></div>
    ${heroVisual(visual)}
  </div>
</section>`;
};

function slug(value) {
  return String(value).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "default";
}

function heroLayout(key) {
  const layouts = {
    "common-landing-page": "split",
    "bengaluru-campus": "cinematic",
    "about-vdc": "manifesto",
    "our-programmes": "lanes-first",
    "our-campuses": "directory",
    "makerspace": "workbench",
    "e-club": "poster",
    "events": "ticket",
    "our-ventures": "portfolio",
    "people": "editorial",
    "apply-for-funding": "center-meter",
    "facilities": "blueprint",
    "news-and-media": "press",
    "news-and-announcements": "press",
    "get-involved": "mosaic",
    "overall-impact": "dashboard",
    "bengaluru-impact": "dashboard",
    "contact-and-connect": "contact",
  };
  return layouts[key] || "split";
}

function heroVisual(visual) {
  const key = slug(visual);
  if (key === "common-landing-page") return pulseFeed();
  if (key === "bengaluru-campus") return `<aside class="hero-visual campus-reel reveal-right"><span>Campus intro reel</span><div class="reel-frame"><video autoplay muted loop playsinline><source src="https://www.w3schools.com/html/mov_bbb.mp4" type="video/mp4" /></video></div><p>Founder studios, events, labs, and partner spaces in one campus story.</p></aside>`;
  if (key === "about-vdc") return `<aside class="hero-visual ready-set-go stage-orbit-v2 reveal-right" data-stage-widget><span class="stage-label">VDC Operating Path</span><div class="stage-ring-v2" aria-hidden="true"></div><span class="stage-node-v2 active" data-stage-tab="0">Ready</span><span class="stage-node-v2" data-stage-tab="1">Set</span><span class="stage-node-v2" data-stage-tab="2">Go</span><div class="stage-core-v2"><strong data-stage-title>Ready</strong><p data-stage-copy>Discover the problem, frame the user, and shape the first venture hypothesis.</p></div></aside>`;
  if (key === "our-programmes") return `<aside class="hero-visual programme-lanes reveal-right"><div><b>Pre-Incubation</b><small>Problem - users - prototype</small></div><div><b>Incubation</b><small>Traction - capital - launch</small></div></aside>`;
  if (key === "our-campuses") return `<aside class="hero-visual campus-selector reveal-right"><button>Bengaluru</button><button>Campus 2</button><button>Campus 3</button><p>Compare facilities, ventures, and programmes.</p></aside>`;
  if (key === "makerspace") return `<aside class="hero-visual maker-grid reveal-right"><span>3D</span><span>PCB</span><span>Laser</span><span>Wood</span><p>Tools mapped by booking, safety, and project type.</p></aside>`;
  if (key === "e-club") return `<aside class="hero-visual club-card reveal-right"><strong>Meetup tonight</strong><p>Founders circle, speaker series, and builder clubs.</p><span>120 active members</span></aside>`;
  if (key === "events") return `<aside class="hero-visual event-ticket reveal-right"><span>Next up</span><strong>Founder Demo Day</strong><div class="countdown" data-countdown>Loading</div></aside>`;
  if (key === "our-ventures") return `<aside class="hero-visual venture-stack reveal-right"><strong>AgniGrid</strong><strong>CareLoop</strong><strong>SkillNest</strong><p>Portfolio by sector, stage, and traction.</p></aside>`;
  if (key === "people") return `<aside class="hero-visual people-orbit reveal-right"><span>Founders</span><span>Mentors</span><span>Speakers</span><p>Stories and expertise in one place.</p></aside>`;
  if (key === "apply-for-funding") return `<aside class="hero-visual funding-meter reveal-right"><span>Eligibility</span><div><i style="--w:72%"></i></div><strong>Grants - Seed - Investor Connect</strong></aside>`;
  if (key === "facilities") return `<aside class="hero-visual floor-preview reveal-right"><span>Lab</span><span>Studio</span><span>Rooms</span><span>Lounge</span></aside>`;
  if (key === "news-and-media" || key === "news-and-announcements") return `<aside class="hero-visual editorial-stack reveal-right"><article>Press release</article><article>Media coverage</article><article>Annual report</article></aside>`;
  if (key === "get-involved") return `<aside class="hero-visual involved-routes reveal-right"><a>Partner</a><a>Mentor</a><a>Invest</a><a>Sponsor</a></aside>`;
  if (key === "overall-impact" || key === "bengaluru-impact") return `<aside class="hero-visual impact-ledger reveal-right"><span>Startups</span><strong>Funding</strong><span>Jobs</span><strong>Reports</strong></aside>`;
  if (key === "contact-and-connect") return `<aside class="hero-visual contact-card reveal-right"><strong>Bengaluru Campus</strong><p>Applications, partnerships, mentors, investors, and media.</p></aside>`;
  return `<aside class="hero-visual abstract-panel reveal-right"><span>VDC</span><strong>Build. Validate. Launch.</strong></aside>`;
}

function pulseFeed() {
  const items = [
    ["STARTUP", "AgniGrid closes Rs 1.8Cr seed round", "just now"],
    ["EVENT", "Demo Day registrations open - 3 days left", "1h ago"],
    ["MENTOR", "Office hours with Priya Menon available this Friday", "2h ago"],
    ["COHORT", "Pre-Incubation Cohort 7 applications close in 5 days", "today"],
    ["NEWS", "VDC Bengaluru ranked Top 10 University Incubator", "yesterday"],
  ];
  const row = ([tag, text, time]) => `<article class="pulse-item"><span class="tag">${tag}</span><p>${text}</p><small>${time}</small></article>`;
  return `<aside class="pulse-feed reveal-right" aria-label="Live VDC pulse"><div class="pulse-head"><span>Live Pulse</span><strong>Now at VDC</strong></div><div class="pulse-window"><div class="pulse-track">${items.map(row).join("")}${items.map(row).join("")}</div></div></aside>`;
}

function cardGrid(cards, cls = "three") {
  return `<div class="container card-grid ${cls} stagger-group">${cards.map((c) => `<article class="glass-card tilt-card"><p class="card-kicker">${c.k}</p><h3>${c.t}</h3><p>${c.p}</p></article>`).join("")}</div>`;
}

function standardPage(label, title, copy, sections, campus = false, currentHref = "") {
  return shell({ title, campus, currentHref, body: `${hero({ label, title, copy, primary: ["Get Started", campus ? "contact.html" : "bengaluru.html"], visual: label })}${sections.join("")}` });
}

const home = shell({
  title: "Venture Development Centre",
  body: `${hero({ label: "Common Landing Page", title: "Where Ideas<br>Become Ventures.", copy: "India's premier university-led innovation ecosystem: three campuses, one mission, and a complete route from idea to venture.", primary: ["Explore Campuses", "campuses.html"], showSecondary: true })}
  <section class="section section-light"><div class="container split"><div class="reveal-left"><p class="section-label">/ 01 About</p><h2>Built to turn student ambition into global impact.</h2></div><p class="reveal-right">VDC brings structured venture building into campus life: validation, prototyping, mentors, capital, facilities, events, and founder community.</p></div>${cardGrid([{k:"Mission",t:"Move ideas into the market.",p:"Structured support from first problem discovery to launch."},{k:"Vision",t:"Make campus a launchpad.",p:"Every serious builder gets tools, network, and operating rhythm."},{k:"Values",t:"Build with courage and care.",p:"Experimentation, ethics, evidence, and measurable impact."}])}</section>
  <section class="section section-dark diagonal"><div class="container section-heading"><div><p class="section-label">/ 02 Programmes</p><h2>Two paths, one venture engine.</h2></div></div><div class="container programme-grid stagger-group"><article class="programme-card tilt-card"><div class="icon-chip">I</div><h3>Pre-Incubation</h3><p>Idea validation, workshops, mentorship, cohort support, and current cohort showcase.</p><a class="button button-secondary magnetic" href="programmes.html#pre-incubation">Learn More</a></article><article class="programme-card tilt-card"><div class="icon-chip">V</div><h3>Incubation</h3><p>Workspace, funding access, mentor network, legal support, and alumni success stories.</p><a class="button button-primary magnetic" href="programmes.html#incubation">Apply Now</a></article></div></section>
  ${impactSection("Overall Impact", [["200","Startups Supported"],["50","Cr Funding Mobilised"],["2000","Jobs Created"],["3","Campuses"],["10","Top University Incubator"],["150","Mentors & Investors"]])}
  <section class="section section-light"><div class="container section-heading"><div><p class="section-label">/ 04 Campuses</p><h2>Choose your launchpad.</h2></div><a class="button button-secondary magnetic" href="campuses.html">Compare Campuses</a></div><div class="container campus-cards stagger-group">${["Bengaluru","Campus 2","Campus 3"].map((name,i)=>`<a class="campus-card tilt-card" href="${i===0?"bengaluru.html":"campuses.html"}"><img src="https://picsum.photos/seed/${name}/720/520" alt="${name}" loading="lazy"><h3>${name}</h3><p>${i===0?"124 startups · 30,000 sq ft · Est. 2018":"Campus overview · programmes · impact"}</p><span>Explore</span></a>`).join("")}</div></section>
  <section class="section section-dark"><div class="container news-layout"><article class="featured-news reveal-left"><p class="card-kicker">News</p><h2>VDC Bengaluru expands founder residency with new prototype labs.</h2><p>Press releases, media coverage, newsletter, annual reports, and media contact live under News.</p><a href="news.html">Read News</a></article><form class="contact-form micro-form reveal-right"><label><input required placeholder=" "><span>Email</span></label><button class="button button-primary magnetic" type="submit">Subscribe</button></form></div></section>`,
  landing: true,
});

function impactSection(title, stats) {
  return `<section class="section impact-section"><div class="container section-heading centered"><p class="section-label">${title}</p><h2>Our Numbers Speak</h2></div><div class="container impact-grid stagger-group" data-counters>${stats.map(([n,l])=>{const isFunding=l.includes("Funding")||l.includes("Raised")||l==="Funding";const isRanking=l.includes("Top");const prefix=isFunding?"Rs ":isRanking?"Top ":"";const suffix=isFunding?"Cr+":isRanking?"":"+";return `<div class="impact-stat"><span class="metric" data-target="${n}" data-prefix="${prefix}" data-suffix="${suffix}">0</span><p>${l}</p></div>`}).join("")}</div></section>`;
}

function contactForm() {
  return `<form class="contact-form micro-form"><label><input required placeholder=" "><span>Name</span></label><label><input type="email" required placeholder=" "><span>Email</span></label><label><input required placeholder=" "><span>Organisation</span></label><label><select required><option value="">Choose one</option><option>Apply</option><option>Partner</option><option>Mentor</option><option>Invest</option></select><span>I want to</span></label><button class="button button-primary magnetic" type="submit">Submit</button></form>`;
}

const about = standardPage("About VDC", "Built to turn student ambition into global impact.", "Mission, vision, values, milestones, leadership, team, institutional partners, and awards.", [
  `<section class="section section-light">${cardGrid([{k:"Mission",t:"Move ideas into the market.",p:"Founder education tied to real validation and launch support."},{k:"Timeline",t:"History and milestones.",p:"A clear institutional journey from launch to multi-campus scale."},{k:"Team",t:"Leadership and partners.",p:"Faculty, operators, investors, and institutional partners."},{k:"Recognition",t:"Awards and recognition.",p:"Proof points that build trust with students and partners."}], "four")}</section>`
]);

const programmes = standardPage("Our Programmes", "Pre-incubation and incubation, built as clear founder paths.", "The flowchart separates early idea support from full venture incubation.", [
  `<section id="pre-incubation" class="section section-light"><div class="container section-heading"><div><p class="section-label">Pre-Incubation</p><h2>For early ideas.</h2></div></div>${cardGrid([{k:"What",t:"What is Pre-Incubation",p:"A structured sprint for testing problems and users."},{k:"Bootcamps",t:"Ideation workshops.",p:"Hands-on bootcamps for early discovery."},{k:"Mentorship",t:"Early idea mentors.",p:"Mentor reviews before overbuilding."},{k:"Cohort",t:"Current cohort showcase.",p:"A place to display teams in progress."}], "four")}</section>
  <section id="incubation" class="section section-dark"><div class="container section-heading"><div><p class="section-label">Incubation</p><h2>For startups ready to build.</h2></div></div><div class="container programme-grid stagger-group"><article class="programme-card"><h3>Selection Criteria and Process</h3><p>Clear eligibility, evaluation, interviews, and cohort timelines.</p></article><article class="programme-card"><h3>What You Get</h3><p>Facilities, mentors, network, funding access, legal support, and alumni success stories.</p></article></div></section>`
]);

const campuses = standardPage("Our Campuses", "Select the right VDC campus.", "Campus selector, Bengaluru overview, Campus 2, Campus 3, and comparison tool.", [
  `<section class="section section-light"><div class="container campus-cards stagger-group">${["Bengaluru Campus Overview","Campus 2 Overview","Campus 3 Overview"].map((name,i)=>`<a class="campus-card tilt-card" href="${i===0?"bengaluru.html":"#"}"><img src="https://picsum.photos/seed/${name}/720/520" alt="${name}"><h3>${name}</h3><p>Programmes · facilities · ventures · impact</p><span>Explore</span></a>`).join("")}</div></section>`
]);

const bengaluru = shell({ title: "Bengaluru Campus", campus: true, currentHref: "bengaluru.html", body: `${hero({ label: "Bengaluru Campus", title: "Innovation lives here.<br>Bengaluru.", copy: "A focused campus landing page with a video-led intro, live traction, and clear next steps into the Bengaluru ecosystem.", primary: ["Start Your Journey", "#"], secondary: ["Watch Campus Reel", "#"], video: true })}
${impactSection("Live Impact Counter", [["124","Startups"],["28","Raised"],["850","Jobs"],["30","Thousand Sq Ft"]])}
<section class="path-bands" aria-label="Start your journey">${[["I have an idea","Pre-Incubation","programmes.html#pre-incubation"],["I'm building a startup","Incubation","programmes.html#incubation"],["I want to make things","Makerspace","makerspace.html"],["I want community","E-Club","eclub.html"]].map(([title,label,href],i)=>`<a class="path-band path-${i}" href="${href}"><span>${label}</span><strong>${title}</strong><em>Explore →</em></a>`).join("")}</section>
<section class="section section-dark"><div class="container section-heading"><div><p class="section-label">Featured Ventures</p><h2>Startups building from Bengaluru.</h2></div><a class="button button-ghost magnetic" href="ventures.html">View Portfolio</a></div><div class="horizontal-rail" data-drag-scroll>${["AgniGrid","CareLoop","SkillNest","Finseed"].map((n,i)=>`<article class="venture-card tilt-card"><h3>${n}</h3><span>${["Deeptech","Healthtech","Edtech","Fintech"][i]}</span><p>Selected Bengaluru venture spotlight with traction, team, and stage context.</p><div><strong>Rs ${i+1}.8Cr</strong><em>Seed · ${8+i*3} people</em></div></article>`).join("")}</div></section>
<section class="section section-light"><div class="container event-layout"><article class="featured-event reveal-left"><p>Upcoming Events Teaser</p><h3>Founder Demo Day</h3><div class="countdown" data-countdown>Loading</div><a href="events.html">See Events</a></article><div class="calendar-grid stagger-group">${Array.from({length:14},(_,i)=>`<span class="${[2,5,10].includes(i+1)?"has-event":""}" data-tip="Bengaluru event">${i+1}</span>`).join("")}</div></div></section>
<section class="logo-marquee" aria-label="Partners logo bar"><div class="ticker-track"><span>Microsoft</span><span>AWS</span><span>NASSCOM</span><span>Startup India</span><span>TiE</span><span>SIDBI</span><span>Microsoft</span><span>AWS</span><span>NASSCOM</span><span>Startup India</span><span>TiE</span><span>SIDBI</span></div></section>` });

function routeCards(items) {
  return `<div class="container route-grid stagger-group">${items.map(([k,t,p,h="#"])=>`<a class="route-card tilt-card" href="${h}"><span>${k}</span><h3>${t}</h3><p>${p}</p></a>`).join("")}</div>`;
}

const makerspace = standardPage("Makerspace", "What can you build here?", "About the makerspace, equipment catalogue, booking, safety, project gallery, team finder, and sponsored equipment partners.", [
  `<section class="section section-light"><div class="container filter-bar"><button class="active">All</button><button>3D Printing</button><button>Electronics</button><button>Laser Cutting</button><button>Woodworking</button></div><div class="container equipment-grid stagger-group">${["3D Printer","Electronics Bench","Laser Cutter","Wood Shop"].map((n)=>`<article class="flip-card"><div><img src="https://picsum.photos/seed/${n}/500/360" alt="${n}"><h3>${n}</h3><p>Available</p></div><div><h3>Specs</h3><p>Safety training required. Book slots online.</p><button>Book Now</button></div></article>`).join("")}</div></section><section class="section section-dark">${routeCards([["Safety","Safety Training and Induction","Training modules and access rules."],["Gallery","Student Project Gallery","Masonry-style showcase of student projects."],["Teams","Team Finder Collaboration Wall","Find collaborators by skill and idea."],["Partners","Sponsored Equipment Partners","Sponsor tooltips and partner credits."]])}</section>`
], true, "makerspace.html");

const eclub = standardPage("E-Club", "Join the city's most electric student founder community.", "Mission, membership tiers, regular meets, speaker series, club projects, and join CTA.", [
  `<section class="section section-dark energetic">${cardGrid([{k:"Explorer",t:"Membership tier.",p:"Talks, meetups, and founder fundamentals."},{k:"Builder",t:"Build circles.",p:"Hack nights, project groups, and workshops."},{k:"Leader",t:"Community leadership.",p:"Host speakers and lead initiatives."}], "three")}</section>${routeCards([["Meets","Regular Meets, GDs and Workshops","Recurring community programming."],["Speakers","E-Club Speaker Series","Past and upcoming operator sessions."],["Projects","Club Projects and Initiatives","Student-led initiatives and showcases."],["Join","Join E-Club Register CTA","Conversion section for new members."]])}`
], true, "eclub.html");

const events = standardPage("Events", "What's happening at VDC Bengaluru.", "Filterable calendar, hackathons, bootcamps, demo days, pitch nights, visits, archives, and host-an-event flow.", [
  `<section class="section section-light"><div class="container event-layout"><article class="featured-event"><p>Next big event</p><h3>Founder Demo Day</h3><div class="countdown" data-countdown>Loading</div><a href="contact.html">Register</a></article><div class="calendar-grid">${Array.from({length:28},(_,i)=>`<span class="${[2,5,10,16,20].includes(i+1)?"has-event":""}" data-tip="VDC Event">${i+1}</span>`).join("")}</div></div></section>${routeCards([["Hackathons","Hackathons and Competitions","Competitive build formats."],["Workshops","Bootcamps and Skill Workshops","Skill-building event tracks."],["Archive","Past Events Archive and Recordings","Recordings and event history."],["Host","Host an Event at VDC","Partner event request flow."]])}`
], true, "events.html");

const ventures = standardPage("Our Ventures", "Meet the startups changing the world from Bengaluru.", "Portfolio grid, profiles, funding milestones, exit stories, acquisitions, and venture news feed.", [
  `<section class="section section-dark"><p class="drag-prompt container">drag to explore</p><div class="horizontal-rail" data-drag-scroll>${["AgniGrid","CareLoop","SkillNest","Finseed","RootWise"].map((n,i)=>`<article class="venture-card tilt-card"><h3>${n}</h3><span>${["Deeptech","Healthtech","Edtech","Fintech","Social Impact"][i]}</span><p>One-line portfolio description for ${n}.</p><div><strong>Rs ${i+1}.8Cr</strong><em>Seed · ${8+i*3} people</em></div></article>`).join("")}</div></section>${routeCards([["Profiles","Individual Venture Profile Pages","Full venture story and metrics."],["Milestones","Funding Raised and Milestones","Funding timeline and traction."],["Exits","Exit Stories and Acquisitions","Editorial success cards."],["News","Venture News Feed","Portfolio updates."]])}`
], true, "ventures.html");

const people = shell({ title: "The People Behind the Ventures", campus: true, currentHref: "people.html", pageClass: "people-page", body: `${hero({ label: "People", title: "The People Behind<br>the Ventures.", copy: "Founder stories and mentor expertise now live together, with two distinct experiences inside one Bengaluru people page.", primary: ["Meet Founders", "#founders"], visual: "People" })}
<nav class="people-subnav"><a href="#founders">Founders</a><a href="#mentors">Mentors</a></nav>
<section id="founders" class="people-founders section section-dark"><div class="container split founder-console" data-founder-console><div class="founder-list reveal-left"><button class="active" data-founder="0" type="button">Aisha · CareLoop</button><button data-founder="1" type="button">Rohan · AgniGrid</button><button data-founder="2" type="button">Meera · SkillNest</button></div><article class="founder-panel reveal-right"><img data-founder-img src="https://picsum.photos/seed/people-founder-aisha/800/560" alt="Founder portrait"><p class="section-label">Founder Story</p><h2 data-founder-title>From campus problem to pilot deployment.</h2><p data-founder-copy>CareLoop moved from hospital interview notes to a live pilot with mentor reviews, prototype grants, and clinical partner access.</p><div class="founder-metrics"><span data-founder-sector>Healthtech</span><span data-founder-stage>Incubation</span><span data-founder-traction>3 pilots</span></div></article></div><div class="container video-grid stagger-group">${["A Day in the Life","Failure and Learning","Advice to First Time Founders"].map((n,i)=>`<button class="video-card founder-card" data-open-video><img src="https://picsum.photos/seed/people-video-${i}/600/420" alt="${n}"><span>Play</span><h3>${n}</h3></button>`).join("")}</div></section>
<section id="mentors" class="people-mentors section section-light"><div class="container section-heading"><div><p class="section-label">Mentors & Speakers</p><h2>Expertise around every founder.</h2></div></div><div class="container mentor-filter" data-mentor-filter><button class="active" data-domain="all" type="button">All</button><button data-domain="product" type="button">Product</button><button data-domain="finance" type="button">Finance</button><button data-domain="legal" type="button">Legal</button><button data-domain="technology" type="button">Technology</button></div><div class="container mentor-map"><span data-domain-card="product" style="--s:150px">Product<br>Nisha</span><span data-domain-card="finance" style="--s:120px">Finance<br>Vikram</span><span data-domain-card="legal" style="--s:135px">Legal<br>Leela</span><span data-domain-card="technology" style="--s:105px">Tech<br>Arun</span></div><div class="container mentor-grid stagger-group">${["Nisha Rao","Vikram Shah","Leela Menon","Arun Iyer"].map((n,i)=>`<article class="profile-card tilt-card mentor-card" data-domain-card="${["product","finance","legal","technology"][i]}"><img src="https://picsum.photos/seed/mentor-combined-${i}/220/220" alt="${n}"><h3>${n}</h3><p>${["Product","Finance","Legal","Technology"][i]} mentor</p><a>Book Office Hours</a></article>`).join("")}</div></section>` });

const funding = standardPage("Apply for Funding", "Capital to fuel your ambition.", "Funding types, eligibility checker, active opportunities, application portal, investor connect, and FAQs.", [
  `<section class="section section-light">${cardGrid([{k:"Grants",t:"Non-dilutive support.",p:"For prototypes, pilots, and validation."},{k:"Equity",t:"Investment access.",p:"For incorporated teams with traction."},{k:"Seed",t:"Launch capital.",p:"Milestone-linked support for market entry."}], "three")}<div class="container quiz-card"><h3>Eligibility Checker Tool</h3>${contactForm()}</div></section>${routeCards([["Calls","Active Funding Opportunities","Deadline-driven live opportunities."],["Portal","Application Portal and Tracker","Multi-step funding form."],["Investors","Investor Connect Program","Investor request flow."],["FAQs","Funding FAQs","Expandable questions."]])}`
]);

const facilities = standardPage("Facilities", "A space built for breakthroughs.", "Interactive campus floor map, zones, offices, rooms, internet specs, and virtual tour.", [
  `<section class="section section-dark"><div class="container facility-layout"><svg class="floor-map" viewBox="0 0 640 420"><rect class="zone" data-zone="Co-working · 120 seats" x="24" y="24" width="260" height="150" rx="12"/><rect class="zone" data-zone="Makerspace · 40 builders" x="310" y="24" width="300" height="150" rx="12"/><rect class="zone" data-zone="Conference rooms · 4 rooms" x="24" y="205" width="180" height="170" rx="12"/><rect class="zone" data-zone="Private offices · 18 cabins" x="230" y="205" width="180" height="170" rx="12"/><rect class="zone" data-zone="Lounge and cafe · 80 capacity" x="436" y="205" width="174" height="170" rx="12"/></svg><aside class="facility-panel" data-facility-panel><h3>Select a zone</h3><p>Hover or click a facility zone.</p></aside></div></section>${routeCards([["Hot Desks","Co-working and Hot Desk Zones","Flexible founder workspace."],["Rooms","Conference and Collaboration Rooms","Bookable rooms."],["Infra","High Speed Internet and Infra Specs","Campus infrastructure."],["Tour","360 Degree Virtual Tour","Virtual campus preview."]])}`
], true, "facilities.html");

const media = standardPage("News and Media", "VDC Bengaluru in the spotlight.", "Press releases, external coverage, photo/video gallery, podcast series, media kit, and press contact.", [
  `<section class="section section-dark"><div class="container news-layout"><article class="featured-news"><p class="card-kicker">Press</p><h2>Founder residency expands with new prototype labs.</h2><p>Featured press story and media coverage.</p></article><div class="news-stack"><article><span>Podcast</span><h3>Building from campus</h3><p>Interview series.</p></article><article><span>Media Kit</span><h3>Brand assets download</h3><p>Logos and photos.</p></article></div></div></section>`
], true, "media.html");

const involved = standardPage("Get Involved", "Be part of what we're building.", "Partner, mentor, invest, sponsor, collaborate, student/faculty connect, and donate.", [
  `<section class="section section-light">${cardGrid([{k:"Partner",t:"Corporates and institutions.",p:"Pilot programmes and partnerships."},{k:"Mentor or Invest",t:"Individual apply.",p:"Join office hours and investment access."},{k:"Sponsor",t:"Sponsor a programme or event.",p:"Fund labs, events, and cohorts."},{k:"Research",t:"Research collaboration.",p:"Faculty and applied innovation."}], "four")}</section>${routeCards([["Students","Student and Faculty Connect","Direct campus connection form."],["Donate","Donate to the Ecosystem","Transparent donation routes."]])}`
], true, "get-involved.html");

const news = standardPage("News and Announcements", "Stories, reports, and media coverage.", "Press releases, media coverage, newsletter, annual report downloads, and media contact.", [
  `<section class="section section-dark"><div class="container news-layout"><article class="featured-news"><p class="card-kicker">Featured</p><h2>Annual impact report released.</h2><p>Combined metrics, campus stories, and portfolio outcomes.</p></article><div class="news-stack"><article><span>Press</span><h3>Press releases</h3><p>Official announcements.</p></article><article><span>Newsletter</span><h3>VDC Newsletter Subscribe</h3><p>Updates in your inbox.</p></article></div></div></section>`
]);

const contact = standardPage("Contact and Connect", "Let's build something extraordinary.", "General enquiry form, social media links, and partner-with-VDC routes.", [
  `<section class="section section-light contact-section"><div class="container contact-grid"><div><p class="section-label">General Enquiry Form</p><h2>Reach the right team.</h2><p>Applications, partnerships, mentorship, investment, and media.</p></div>${contactForm()}</div></section>`
]);

const impact = standardPage("Overall Impact", "The combined VDC impact across campuses.", "This is the common landing impact page: all-campus metrics, SDG alignment, total funding, total jobs, and annual reports.", [
  impactSection("Overall Impact", [["200","Startups Supported"],["50","Funding"],["2000","Jobs Created"],["3","Campuses"],["10","Top Incubator"],["150","Mentors"]])
]);

const bengaluruImpact = standardPage("Bengaluru Impact", "Bengaluru's campus-level venture dashboard.", "This page is separate from common impact and focuses only on Bengaluru metrics, cohorts, jobs, SDG alignment, stories, and reports.", [
  impactSection("Bengaluru Metrics Dashboard Live", [["124","Startups"],["28","Raised"],["850","Jobs"],["12","Cohorts"],["9","SDGs"],["6","Reports"]]),
  `<section class="section section-light"><div class="container section-heading"><div><p class="section-label">Bengaluru Impact Stories</p><h2>Social and environmental impact from the campus portfolio.</h2></div></div>${cardGrid([{k:"Funding Raised by Cohort",t:"Cohort momentum.",p:"Year-wise funding chart and milestones."},{k:"Jobs Created",t:"Portfolio employment.",p:"Cumulative jobs created by companies."},{k:"SDG Tracker",t:"Impact alignment.",p:"Startups mapped to SDG outcomes."},{k:"Reports",t:"Year in Review.",p:"Annual reports and downloadable summaries."}], "four")}</section>`
], true, "bengaluru-impact.html");

const files = {
  "index.html": home,
  "about.html": about,
  "programmes.html": programmes,
  "campuses.html": campuses,
  "bengaluru.html": bengaluru,
  "makerspace.html": makerspace,
  "eclub.html": eclub,
  "events.html": events,
  "ventures.html": ventures,
  "people.html": people,
  "impact.html": impact,
  "bengaluru-impact.html": bengaluruImpact,
  "funding.html": funding,
  "facilities.html": facilities,
  "media.html": media,
  "news.html": news,
  "get-involved.html": involved,
  "contact.html": contact,
};

for (const [file, html] of Object.entries(files)) writeFileSync(file, html);
