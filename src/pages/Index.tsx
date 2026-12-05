import { useEffect } from "react";
import { motion } from "framer-motion";
import { HeroSection } from "@/components/portfolio/HeroSection";
import { PortfolioFooter } from "@/components/portfolio/PortfolioFooter";
import { PortfolioNavbar } from "@/components/portfolio/PortfolioNavbar";
import { Section } from "@/components/portfolio/Section";
import { usePointerGlow } from "@/components/portfolio/usePointerGlow";

const timeline = [
  {
    date: "AUG 2026",
    title: "ShadowFox — Cybersecurity Intern",
    tag: "internship",
    link: "https://lnkd.in/p/dc_qQH9Z",
    points: [
      <>
        <span className="hl">One-month virtual internship</span>
      </>,
      "Attack-surface recon, network traffic and protocol auditing",
      "Binary inspection, cryptanalysis, credential security, privilege escalation",
    ],
  },
  {
    date: "JUN 2026",
    title: "Responsible Disclosure",
    tag: "security",
    link: "https://lnkd.in/p/d9v72xr2",
    points: [
      <>
        <span className="hl">Two high-severity vulnerabilities</span> reported through
        formal channels
      </>,
      "Technical details stay private while the report is under review",
      <>
        <span className="hl">Vendor notified first</span>, shared publicly only
        after the fix
      </>,
      <>
        <span className="hl">Fix verified</span>, the issue is closed on the live
        system
      </>,
    ],
  },
  {
    date: "FEB 2026",
    title: "AI Innovation Challenge — 4th Statewide",
    tag: "hackathon",
    link: "https://lnkd.in/p/d94Hbq7p",
    points: [
      "NxVoy, AI travel agent",
      <>
        Placed <span className="hl">4th statewide</span> at i-HUB Ahmedabad
      </>,
      "35 shortlisted teams from 100+ submissions",
    ],
  },
  {
    date: "2025 — 2026",
    title: "Google Student Ambassador",
    tag: "community",
    link: "https://lnkd.in/p/d_TmqU_m",
    points: [
      "Built community, learned leadership, shipped initiatives",
      "Stepped out of my comfort zone",
      <>
        <span className="hl">Google x PING Network</span>, GEC Rajkot
      </>,
    ],
  },
];

const skillGroups: {
  label: string;
  tiles: { name: string; icon: string; white?: boolean }[];
}[] = [
  {
    label: "Cybersecurity",
    tiles: [
      { name: "Burp Suite", icon: "burpsuite.svg", white: true },
      { name: "OWASP ZAP", icon: "owasp-zap.png" },
      { name: "Metasploit", icon: "Metasploit.svg" },
      { name: "Kali Linux", icon: "kali-linux.svg" },
      { name: "Wireshark", icon: "wireshark.png" },
      { name: "OWASP", icon: "OWASP.svg" },
      { name: "Nmap", icon: "nmap-official.svg" },
      { name: "OWASP Top 10", icon: "mdi-shield-check.svg" },
    ],
  },
  {
    label: "Gen-AI",
    tiles: [
      { name: "OpenAI", icon: "openai.svg", white: true },
      { name: "Anthropic", icon: "anthropic.svg" },
      { name: "Prompt Eng.", icon: "mdi-chat-processing.svg" },
      { name: "LLMs", icon: "mdi-brain.svg" },
      { name: "AI Agents", icon: "mdi-robot.svg" },
      { name: "MCP", icon: "mcp-white.png" },
      { name: "RAG", icon: "mdi-database-search.svg" },
    ],
  },
  {
    label: "Languages",
    tiles: [
      { name: "Python", icon: "python.svg" },
      { name: "C", icon: "c.svg" },
      { name: "Java", icon: "java.svg" },
      { name: "JavaScript", icon: "javascript.svg" },
      { name: "HTML5", icon: "html5.svg" },
      { name: "CSS3", icon: "css3.svg" },
      { name: "SQL", icon: "mdi-database.svg" },
      { name: "Bash", icon: "Bash.svg" },
    ],
  },
  {
    label: "Systems & Tools",
    tiles: [
      { name: "Linux", icon: "linux.svg" },
      { name: "Git", icon: "git.svg" },
      { name: "GitHub", icon: "github-white.svg" },
      { name: "Node.js", icon: "nodejs.svg" },
      { name: "React", icon: "React.svg" },
      { name: "TCP/IP", icon: "mdi-lan.svg" },
      { name: "DNS", icon: "mdi-dns.svg" },
      { name: "TLS", icon: "mdi-shield-lock.svg" },
    ],
  },
];

const Index = () => {
  usePointerGlow();
  useEffect(() => {
    document.title = "Manthan Darji | Portfolio";
    const ensureMeta = (name: string, content: string) => {
      let tag = document.querySelector(`meta[name='${name}']`) as HTMLMetaElement | null;
      if (!tag) {
        tag = document.createElement("meta");
        tag.setAttribute("name", name);
        document.head.appendChild(tag);
      }
      tag.setAttribute("content", content);
    };

    ensureMeta("description", "Manthan Darji, Computer Engineering student at GEC Rajkot, betting on AI & CyberSecurity. ShadowFox intern, builder of Arc-Scan and NxVoy.");
  }, []);
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    el?.scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  };
  return <div className="min-h-screen">
      {/* ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-10">
        <div className="absolute inset-0 cyber-grid" />
        <div className="absolute inset-0 scanlines" />
        <div className="absolute inset-0" style={{
        background: "radial-gradient(600px circle at var(--mx, 18%) var(--my, 8%), hsl(var(--primary)/0.16), transparent 55%), radial-gradient(420px circle at 85% 30%, hsl(var(--primary-2)/0.08), transparent 60%)"
      }} />
      </div>

      <PortfolioNavbar />

      <main>
        <HeroSection onContact={() => scrollTo("contacts")} />

        <Section id="achievements" num="01" title="Achievements" kicker="Checkpoint 01 — proof-of-work">
          <div className="tl">
            {timeline.map((t) => (
              <div className="tl-item" key={t.date}>
                <span className="tl-dot" />
                <span className="tl-date">{t.date}</span>
                <div className="tl-card glass">
                  <a className="tl-link" href={t.link} target="_blank" rel="noopener noreferrer" aria-label={`${t.title} — LinkedIn post`}>
                    ↗ Link
                  </a>
                  <h3>
                    {t.title} <span className="tag">{t.tag}</span>
                  </h3>
                  <ul className="pts">
                    {t.points.map((p, i) => (
                      <li key={i}>{p}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </Section>

        <Section id="works" num="02" title="Projects" kicker="Checkpoint 02 — building-in-public">
          <p className="status">
            Status: <b>Shipped.</b>
          </p>
          <div className="grid2">
            <a className="brutal" href="https://github.com/Manthan-Darji/Arc-Scan" target="_blank" rel="noopener">
              <h3>
                Arc-Scan <span className="ext">↗ GitHub</span>
              </h3>
              <ul className="pts">
                <li>Terminal-based scanner for authorized network assessments</li>
                <li>Host discovery, concurrent TCP port scanning, service and banner detection, TLS checks</li>
                <li>Structured reports: terminal, JSON, CSV, XML</li>
              </ul>
              <p className="tech">
                <b>Python · Asyncio · TCP/IP · TLS</b> — 2026
              </p>
            </a>
            <a className="brutal" href="https://github.com/Manthan-Darji/nxvoy" target="_blank" rel="noopener">
              <h3>
                NxVoy, AI Travel Agent <span className="ext">↗ GitHub</span>
              </h3>
              <ul className="pts">
                <li>AI agent for dynamic travel planning</li>
                <li>
                  <span className="hl">4th statewide</span>, AI Innovation Challenge 2026,
                  i-HUB Ahmedabad
                </li>
              </ul>
              <p className="tech">
                <b>Python · LLMs · AI Agents</b> — Feb 2026
              </p>
            </a>
          </div>
        </Section>

        <Section id="skills" num="03" title="Stack" kicker="Checkpoint 03 — stack">
          {skillGroups.map((g) => (
            <div className="stack-group glass" key={g.label}>
              <p className="label">
                <b>//</b> {g.label}
              </p>
              <div className="tiles">
                {g.tiles.map((t) => (
                  <div className="tile" key={t.name}>
                    <img
                      src={`/icons/${t.icon}`}
                      alt={t.name}
                      loading="lazy"
                      className={t.white ? "w" : undefined}
                    />
                    <span>{t.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
          <div className="stack-group glass">
            <p className="label">
              <b>//</b> Soft Skills
            </p>
            <div className="chips">
              {["Communication", "First Principle Thinking", "Problem Breakdown"].map((t) => (
                <span className="chip" key={t}>
                  {t}
                </span>
              ))}
            </div>
          </div>
        </Section>

        <Section id="education" num="04" title="Education" kicker="Checkpoint 04 — where-i-study">
          <div className="grid2">
            <div className="edu-card glass">
              <p className="label">
                2024 — 2028 <span className="tag g">SEM 5</span>
              </p>
              <h3>Govt. Engr. College, Rajkot</h3>
              <p>BE in Computer Engineering (GTU)</p>
            </div>
            <div className="edu-card glass">
              <p className="label">2022 — 2024</p>
              <h3>S.V. High School, Kadi</h3>
              <p>
                HSE - Science. <span className="hl">PR - 90.</span>
                <br />
                <span className="hl">JEE (Mains) - 86.</span>
              </p>
            </div>
          </div>
        </Section>

        <Section id="about" num="05" title="About Me" kicker="Checkpoint 05 — first-principles">
          <div className="about">
            <div className="glass">
              <p>
                I don&rsquo;t just write code. I question it.
                <br />
                <br />
                My approach is simple but rare: First Principles Thinking. While the herd follows
                tutorials step-by-step, I prefer breaking things to understand how they work from
                the core.
                <br />
                <br />
                I am driven by a relentless curiosity in tech - whether it&rsquo;s System Architecture or
                Gen-AI, I dig deep until I find the &ldquo;why&rdquo; behind the &ldquo;how&rdquo;. I don&rsquo;t settle for &ldquo;it
                works&rdquo;. I need to know why it works.
              </p>
            </div>

            <div className="fun">
              <p>Fun Facts</p>
              <div className="grid2">
                <div className="fact">
                  <span>*</span> My Music playlist is heavier than my backend logic
                </div>
                <div className="fact">
                  <span>*</span> Coffee doesn&rsquo;t wake me up. A compilation error does
                </div>
              </div>
            </div>
          </div>
        </Section>

        <Section id="contacts" num="06" title="Contacts" kicker="Checkpoint 06 — ping-me">
          <div className="contact">
            <div className="glass">
              <ul className="pts">
                <li>Open to freelance opportunities.</li>
                <li>Other requests or questions? Just ping me.</li>
              </ul>
              <p>
                <span className="slash">//</span> Always ready to team up for something that
                actually Matters.
              </p>

              <div className="duo">
                <a href="mailto:solankimanthan0143@gmail.com" className="duo-card">
                  <span className="duo-ic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="4" width="20" height="16" rx="3"/><path d="m2 7 10 6L22 7"/></svg></span>
                  <span className="duo-tx"><b>Email</b><small>Send a mail</small></span>
                  <span className="duo-go">↗</span>
                </a>
                <a href="https://bit.ly/Manthan_Discord" target="_blank" rel="noopener noreferrer" className="duo-card">
                  <span className="duo-ic"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z"/></svg></span>
                  <span className="duo-tx"><b>Discord</b><small>Chat with me</small></span>
                  <span className="duo-go">↗</span>
                </a>
              </div>
            </div>

            <motion.div initial={{
              opacity: 0,
              y: 12
            }} whileInView={{
              opacity: 1,
              y: 0
            }} viewport={{
              once: true,
              amount: 0.4
            }} transition={{
              duration: 0.4
            }} className="term">
              <p>terminal</p>
              <p>$ echo &ldquo;Let&rsquo;s build something that matters !&rdquo;</p>
              <p className="term-out">Let&rsquo;s build something that matters !</p>
              <button type="button" onClick={() => scrollTo("home")} className="back">
                Back to top
              </button>
            </motion.div>
          </div>
        </Section>
      </main>

      <PortfolioFooter />
    </div>;
};
export default Index;
