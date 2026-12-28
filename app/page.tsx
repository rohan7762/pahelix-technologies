
const services = [
  {
    n: "01",
    tag: "WEB & SOFTWARE",
    title: "Digital products built around your business.",
    desc: "From polished business websites to custom web applications and internal dashboards, we turn practical needs into useful, dependable software.",
    items: ["Business websites", "Custom web applications", "Admin dashboards"]
  },
  {
    n: "02",
    tag: "AI SOLUTIONS",
    title: "Make intelligent technology work for you.",
    desc: "Bring AI into real workflows with purposeful assistants, knowledge experiences, and smart features designed around the way people work.",
    items: ["AI assistants", "Knowledge experiences", "AI-powered features"]
  },
  {
    n: "03",
    tag: "AUTOMATION",
    title: "Spend less time on repetitive work.",
    desc: "Connect the tools you already use and simplify recurring processes with practical workflow automation and integrations.",
    items: ["Workflow automation", "System integrations", "Process improvement"]
  }
];

const steps = [
  ["01", "Discover", "We learn about your goals, users, and the problem worth solving."],
  ["02", "Plan", "We shape a clear scope, practical approach, and delivery milestones."],
  ["03", "Build", "We develop in focused steps and keep communication clear."],
  ["04", "Improve", "We test, refine, and help you move forward with confidence."]
];

function Mark({ small = false }: { small?: boolean }) {
  return (
    <span className={"mark" + (small ? " small" : "")}>
      <svg viewBox="0 0 44 44" fill="none">
        <path
          d="M10 34V10h12.5c7.2 0 11.5 3.8 11.5 10s-4.3 10-11.5 10H10"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 10c8 5 8 19 16 24M34 10c-8 5-8 19-16 24"
          stroke="#37D8E8"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );
}

const mail = "pahelixtechnologies@gmail.com";

export default function Home() {
  return (
    <main>
      <div className="announcement">
        <i /> INDEPENDENT TECHNOLOGY STUDIO <b>·</b> NEPAL
      </div>

      <header className="header">
        <a className="brand" href="#top">
          <Mark />
          <span>
            <strong>PAHELIX</strong>
            <small>TECHNOLOGIES</small>
          </span>
        </a>

        <nav>
          <a href="#services">What we do</a>
          <a href="#approach">Our approach</a>
          <a href="#about">About</a>
        </nav>

        <a className="navcta" href="#contact">
          Start a conversation ↗
        </a>
      </header>

      <section className="hero" id="top">
        <div className="gridbg" />

        <div className="heroCopy">
          <div className="eyebrow">
            <i /> SOFTWARE　·　AI　·　AUTOMATION
          </div>

          <h1>
            Ideas into
            <br />
            <em>intelligent</em>
            <br />
            experiences.
          </h1>

          <p>
            We build thoughtful software and practical AI-powered solutions
            that help people and businesses move forward.
          </p>

          <div className="actions">
            <a className="button" href="#contact">
              Discuss your project ↗
            </a>
            <a className="plain" href="#services">
              Explore what we do ↓
            </a>
          </div>

          <div className="footnote">
            — BUILT WITH PURPOSE. DESIGNED FOR WHAT’S NEXT.
          </div>
        </div>

        <div className="art">
          <div className="orbit o1" />
          <div className="orbit o2" />
          <div className="orbit o3" />

          <div className="core">
            <Mark />
            <strong>
              P<span>×</span>H
            </strong>
          </div>

          <div className="float top">
            ✳　Human-centred
            <br />
            　　 <b>technology</b>
          </div>

          <div className="float bottom">
            ▂▅▃　Built for
            <br />
            　　 <b>real progress</b>
          </div>

          <small>A NEW KIND OF CONNECTION</small>
        </div>

        <div className="heroBottom">
          <span>01 / WHAT WE BELIEVE</span>
          <span>Technology should make the complex feel simple.</span>
          <a href="#about">↓</a>
        </div>
      </section>

      <section className="intro" id="about">
        <div className="kicker">
          A CLEARER WAY FORWARD <b>— 01</b>
        </div>

        <div className="introGrid">
          <h2>
            Technology is only powerful when it{" "}
            <em>solves something real.</em>
          </h2>

          <div>
            <p>
              PAHELIX Technologies is an independent technology studio
              focused on software, artificial intelligence, and automation.
            </p>

            <p>
              We bring curiosity and engineering together to create digital
              tools that are useful, accessible, and ready to grow with your
              goals.
            </p>

            <a className="inline" href="#contact">
              Get to know us ↗
            </a>
          </div>
        </div>
      </section>

      <section className="services" id="services">
        <div className="sectionHead">
          <div>
            <div className="kicker">
              WHAT WE DO <b>— 02</b>
            </div>
            <h2>
              Build what’s <em>next.</em>
            </h2>
          </div>

          <p>
            Focused digital capabilities. Thoughtful execution. Solutions
            shaped around your goals.
          </p>
        </div>

        <div className="serviceList">
          {services.map((s) => (
            <article className="service" key={s.n}>
              <div className="num">{s.n}</div>

              <div>
                <div className="tag">{s.tag}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>

                <div className="pills">
                  {s.items.map((x) => (
                    <span key={x}>{x}</span>
                  ))}
                </div>
              </div>

              <div className="serviceArrow">↗</div>
            </article>
          ))}
        </div>
      </section>

      <section className="approach" id="approach">
        <div className="approachHead">
          <div>
            <div className="kicker">
              HOW WE WORK <b>— 03</b>
            </div>

            <h2>
              Clarity first.
              <br />
              <em>Progress always.</em>
            </h2>
          </div>

          <p>
            Good work starts with listening. Our process keeps the important
            things visible: the problem, the people, and the outcome.
          </p>
        </div>

        <div className="steps">
          {steps.map((s) => (
            <article key={s[0]}>
              <div className="stepNum">
                {s[0]} <i />
              </div>
              <h3>{s[1]}</h3>
              <p>{s[2]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="principles">
        <div className="principleMark">
          <Mark />
        </div>

        <div>
          <div className="kicker">
            THE PAHELIX PRINCIPLE <b>— 04</b>
          </div>

          <h2>
            Make it useful.
            <br />
            <em>Make it meaningful.</em>
          </h2>

          <p>
            We believe the best technology does more than look impressive.
            It removes friction, creates opportunity, and gives people room
            to do their best work.
          </p>
        </div>

        <div className="orbitWord">
          <span>IDEAS</span>
          <span>ENGINEERING</span>
          <span>IMPACT</span>
        </div>
      </section>

      {/* PROJECT INQUIRY SECTION */}

      <section className="contact" id="contact">
        <div className="glow" />

        <div className="kicker">
          HAVE A CHALLENGE IN MIND? <b>— 05</b>
        </div>

        <h2>
          Let’s make
          <br />
          <em>something matter.</em>
        </h2>

        <p>
          Tell us what you’re trying to build, improve, or simplify.
          Share your project details and let's explore what's possible.
        </p>

        <form
          className="inquiryForm"
          action="https://formsubmit.co/pahelixtechnologies@gmail.com"
          method="POST"
        >
          <input
            type="hidden"
            name="_subject"
            value="New PAHELIX Project Inquiry"
          />

          <input type="hidden" name="_template" value="table" />

          <input
            type="hidden"
            name="_next"
            value="https://pahelix-technologies.vercel.app/?inquiry=success#contact"
          />

          <input
            type="text"
            name="_honey"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden="true"
            className="honeypot"
          />

          <div className="formGrid">
            <label>
              FULL NAME *
              <input
                name="name"
                type="text"
                placeholder="Your full name"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
              />
            </label>

            <label>
              EMAIL ADDRESS *
              <input
                name="email"
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>

            <label>
              PHONE / WHATSAPP
              <input
                name="phone"
                type="tel"
                placeholder="+977 ..."
                autoComplete="tel"
                maxLength={30}
              />
            </label>

            <label>
              SERVICE REQUIRED *
              <select name="service" required defaultValue="">
                <option value="" disabled>
                  Select a service
                </option>
                <option>Business website</option>
                <option>Custom web application</option>
                <option>Admin dashboard</option>
                <option>AI solutions</option>
                <option>Workflow automation</option>
                <option>System integration</option>
                <option>Other</option>
              </select>
            </label>

            <label className="fullField">
              ESTIMATED BUDGET
              <select name="budget" defaultValue="Not decided">
                <option>Not decided</option>
                <option>Under NPR 10,000</option>
                <option>NPR 10,000–30,000</option>
                <option>NPR 30,000–75,000</option>
                <option>NPR 75,000+</option>
              </select>
            </label>

            <label className="fullField">
              PROJECT DETAILS *
              <textarea
                name="message"
                rows={5}
                placeholder="Tell us about your idea, requirements, and goals..."
                required
                minLength={10}
                maxLength={5000}
              />
            </label>
          </div>

          <button className="button formButton" type="submit">
            Send project inquiry ↗
          </button>

          <small>
            YOUR INFORMATION WILL BE USED TO RESPOND TO YOUR PROJECT ENQUIRY.
          </small>
        </form>
      </section>

      <footer className="footer">
        <a className="brand" href="#top">
          <Mark small />
          <span>
            <strong>PAHELIX</strong>
            <small>TECHNOLOGIES</small>
          </span>
        </a>

        <i>Engineering Tomorrow.</i>

        <div>
          <a href="#contact">Get in touch ↗</a>
          <small>
            © {new Date().getFullYear()} PAHELIX Technologies
          </small>
        </div>
      </footer>
    </main>
  );
}
