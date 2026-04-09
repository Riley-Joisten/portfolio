document.addEventListener("DOMContentLoaded", () => {
    const runtimeProjectLinks = window.PORTFOLIO_PROJECT_LINKS || {};
    const currentOrigin = typeof window !== "undefined" ? window.location.origin : "";
    const safeCurrentOrigin = /^https?:/i.test(currentOrigin) ? currentOrigin : "";
    const currentProtocol = typeof window !== "undefined" ? window.location.protocol : "http:";
    const currentHost = typeof window !== "undefined" ? window.location.hostname : "localhost";
    const currentLabels = currentHost.split(".");
    let lastFocusedCard = null;

    function isIpv4Host(host) {
        return /^\d{1,3}(\.\d{1,3}){3}$/.test(host);
    }

    const outcomeCatalog = [
        ["PLO 1", "Requirements and environment analysis", "Analyze needs, design the environment, and document the solution clearly."],
        ["PLO 2", "Troubleshooting and monitoring", "Diagnose technical problems, document fixes, and monitor system behaviour."],
        ["PLO 3", "Secure computing practice", "Build and maintain systems with security and risk reduction in mind."],
        ["PLO 4", "Testing and robust solutions", "Validate software through debugging, testing, and dependable implementation."],
        ["PLO 5", "Communication and collaboration", "Work clearly with teammates and stakeholders."],
        ["PLO 6", "Professional growth", "Keep learning, adapt to new tools, and improve work habits over time."],
        ["PLO 7", "Project management", "Plan, track, prioritize, and deliver work responsibly."],
        ["PLO 8", "Ethical and legal awareness", "Consider privacy, licensing, honesty, and responsible computing decisions."],
        ["PLO 9", "Emerging trends", "Investigate new tools or frameworks and apply them thoughtfully."],
        ["PLO 10", "Software requirements", "Gather and define functional and non-functional software requirements."],
        ["PLO 11", "Industry-standard software development", "Design, build, test, document, and maintain software using accepted practices."],
        ["PLO 12", "Design concepts and architecture", "Apply design principles, architecture choices, and user experience thinking."],
        ["PLO 13", "Data storage solutions", "Model, implement, and maintain data storage that matches business needs."],
        ["PLO 14", "Networked software integration", "Build solutions that work across APIs, protocols, and distributed services."],
    ].map(([id, title, summary]) => ({ id, title, summary }));

    const employabilitySkills = [
        ["Communication", "Writing, speaking, presenting, and responding clearly for technical and non-technical audiences."],
        ["Numeracy", "Using counts, pagination, validation rules, and measurable logic accurately in software work."],
        ["Critical Thinking & Problem Solving", "Breaking problems apart, evaluating options, and solving them systematically."],
        ["Information Management", "Collecting, organizing, evaluating, and applying information with the right tools."],
        ["Interpersonal", "Working respectfully with others and contributing to team goals."],
        ["Personal", "Managing time, adapting, taking responsibility, and reflecting on improvement."],
    ].map(([id, summary]) => ({ id, summary }));

    const projectsData = {
        "1": {
            slug: "sushi",
            title: "Sushi Bai Kiyoshi",
            summary: "Restaurant ordering and operations app with separate frontend and backend services.",
            tags: ["React 19", "Express", "PostgreSQL", "Route-based backend"],
            overviewHtml: `
                <p>This project is split into a React frontend and an Express backend, which makes it a stronger example of real application structure than a single static site.</p>
                <p>The backend includes routes for menu items, orders, inventory, users, analytics, supplier addresses, and receiving workflows, while the database layer adapts older query placeholders for PostgreSQL.</p>
            `,
            reflectionHtml: `
                <p>I learned how much better a project scales when interface code, API routes, and database responsibilities are separated instead of mixed together.</p>
                <p>This project shows that I can think about operations, data flow, and system structure the way a programmer analyst should.</p>
                <ul class="detail-list">
                    <li>I translated a real workflow into routes, views, and database-backed actions.</li>
                    <li>I focused on maintainability instead of only visual output.</li>
                    <li>I became more confident working across the full stack.</li>
                </ul>
            `,
            accessHtml: `
                <p>This project is presented with a screenshot, technology tags, an interface preview, and deployment notes because it is currently best reviewed as a local or multi-service build.</p>
                <ul class="detail-list">
                    <li>Best access path: run the frontend and backend together.</li>
                    <li>Evidence included: screenshot, workflow preview, stack summary, and hosting note.</li>
                    <li>Reviewer takeaway: the project is substantial even before the public deployment path is finished.</li>
                </ul>
            `,
            outcomes: ["PLO 1", "PLO 3", "PLO 4", "PLO 5", "PLO 7", "PLO 8", "PLO 10", "PLO 11", "PLO 13", "PLO 14"],
            skills: ["Communication", "Numeracy", "Critical Thinking & Problem Solving", "Information Management", "Interpersonal", "Personal"],
            defaultStatus: "Local build ready",
            defaultHosting: "Frontend + API host",
            defaultNote: "Deploy the frontend and backend together, then paste the public URL into projects-config.js.",
            interactiveHTML: `
                <div class="large-demo modal-board">
                    <div class="board-header">Kitchen Dispatch Board</div>
                    <div class="board-row"><div><strong>Table 07</strong><span>Dragon Roll</span></div><span>Queued</span></div>
                    <div class="board-row"><div><strong>Table 12</strong><span>Miso Ramen</span></div><span>Cooking</span></div>
                    <div class="board-row"><div><strong>Table 02</strong><span>Salmon Nigiri</span></div><span>Ready</span></div>
                </div>
            `,
        },
        "2": {
            slug: "dcsa",
            title: "DCSA Club Portal",
            summary: "Next.js club directory with Supabase data, authentication, search, and live member counts.",
            tags: ["Next.js 16", "React 19", "Supabase", "Tailwind CSS"],
            overviewHtml: `
                <p>The portal uses the App Router with Supabase for club data, asset URLs, and authentication. Users can search by club name, filter by category, and open detail pages for each group.</p>
                <p>A strong part of this build is the way the page pulls club data with related member counts and then reshapes the result for clean client-side rendering.</p>
            `,
            reflectionHtml: `
                <p>I learned how useful it is to clean and shape data before it reaches the UI. That made search, filtering, and presentation easier to reason about.</p>
                <p>This project shows I can build a polished full-stack web application with authentication, data relationships, and a deployment-ready structure.</p>
                <ul class="detail-list">
                    <li>I improved at building with a modern framework rather than relying on starter-template defaults.</li>
                    <li>I balanced user experience, data access, and maintainable structure together.</li>
                    <li>I gained stronger confidence with production-style environment configuration.</li>
                </ul>
            `,
            accessHtml: `
                <p>This is one of the easiest projects in the portfolio to review because the interface is already visually mature and the deployment path is straightforward.</p>
                <ul class="detail-list">
                    <li>Best access path: Vercel deployment after environment variables are set.</li>
                    <li>Evidence included: screenshot, stack summary, interactive preview, and hosting note.</li>
                    <li>Reviewer takeaway: this is a strong example of a graduating-level web application build.</li>
                </ul>
            `,
            outcomes: ["PLO 1", "PLO 4", "PLO 5", "PLO 6", "PLO 7", "PLO 9", "PLO 10", "PLO 11", "PLO 12", "PLO 13"],
            skills: ["Communication", "Critical Thinking & Problem Solving", "Information Management", "Interpersonal", "Personal"],
            defaultStatus: "Ready for Vercel",
            defaultHosting: "Vercel",
            defaultNote: "Add the public Supabase variables in Vercel and then paste the production URL into projects-config.js.",
            interactiveHTML: `
                <div class="large-demo browser-shell modal-browser">
                    <div class="browser-header">Explore / Clubs</div>
                    <div class="browser-body">
                        <div class="browser-search"></div>
                        <div class="browser-cards">
                            <div class="browser-card"><strong>Anime Club</strong><span>Social</span></div>
                            <div class="browser-card"><strong>Robotics Society</strong><span>Academic</span></div>
                        </div>
                    </div>
                </div>
            `,
        },
        "3": {
            slug: "inft",
            title: "Web Shop Local API",
            summary: "Webpack storefront and local Express API covering product CRUD, pagination, logging, and validation.",
            tags: ["Express", "MongoDB", "Webpack", "Mongoose"],
            overviewHtml: `
                <p>This project keeps the storefront experience while moving backend functionality into a local Express API. The API supports CRUD operations, pagination, and validation.</p>
                <p>The server uses request logging, custom error handling, and a Mongoose connection that can target either local MongoDB or MongoDB Atlas for deployment.</p>
            `,
            reflectionHtml: `
                <p>I learned how to preserve an existing user interface while swapping in a new API behind it, which forced me to think carefully about contracts, validation, and error handling.</p>
                <p>This project shows I can design and troubleshoot application behaviour across the browser, server, and database instead of treating them as separate assignments.</p>
                <ul class="detail-list">
                    <li>I practised building endpoints that behave predictably under pagination and CRUD actions.</li>
                    <li>I improved at diagnosing API issues through logs and custom error handling.</li>
                    <li>I gained stronger deployment awareness by preparing the project for MongoDB Atlas.</li>
                </ul>
            `,
            accessHtml: `
                <p>This project is easy to explain because the API behaviour, middleware choices, and storefront relationship are all visible in the portfolio summary.</p>
                <ul class="detail-list">
                    <li>Best access path: Vercel with MongoDB Atlas or local review.</li>
                    <li>Evidence included: API preview, stack notes, CRUD summary, and deployment plan.</li>
                    <li>Reviewer takeaway: this project demonstrates backend reasoning and debugging maturity.</li>
                </ul>
            `,
            outcomes: ["PLO 2", "PLO 4", "PLO 5", "PLO 7", "PLO 8", "PLO 10", "PLO 11", "PLO 12", "PLO 13", "PLO 14"],
            skills: ["Communication", "Numeracy", "Critical Thinking & Problem Solving", "Information Management", "Personal"],
            defaultStatus: "Ready for Vercel with MongoDB Atlas",
            defaultHosting: "Vercel",
            defaultNote: "Deploy with MONGODB_URI configured so the frontend and serverless API can share one public domain.",
            interactiveHTML: `
                <div class="large-demo modal-code">
                    <div class="code-header">Product API</div>
                    <div class="code-block">
                        <div class="code-block-line"><strong>GET</strong> /api/products?page=1&amp;perPage=10</div>
                        <div class="code-block-line">200 OK</div>
                        <div class="code-block-line">{ pagination: { currentPage: 1, totalPages: 4 } }</div>
                        <div class="code-block-line">{ records: [{ name: "Laptop", stock: 8 }] }</div>
                    </div>
                </div>
            `,
        },
        "4": {
            slug: "assignment3",
            title: "Campus Mailbox",
            summary: "Docker-based mailbox app combining PHP, Postgres, and a Node JWT login service.",
            tags: ["PHP", "Postgres", "JWT", "Docker"],
            overviewHtml: `
                <p>This project combines multiple layers: a PHP mail API, a Postgres schema with seeded inbox data, and a Node service that handles login and token generation.</p>
                <p>The front end exposes a mailbox flow where users can sign in, read seeded mail tied to their account, and create new messages that are saved back to the database.</p>
            `,
            reflectionHtml: `
                <p>I learned how much coordination is needed when authentication, database structure, and application logic all depend on one another.</p>
                <p>This project shows that I can connect services, manage data responsibly, and think about how different parts of a system work together in a more analyst-style way.</p>
                <ul class="detail-list">
                    <li>I practised connecting identity, persistence, and interface behaviour into one flow.</li>
                    <li>I became more comfortable reading seeded data and schema logic as part of a full application.</li>
                    <li>I strengthened my understanding of how deployment requirements change when a stack is multi-service.</li>
                </ul>
            `,
            accessHtml: `
                <p>This project is better reviewed through rich description and architecture notes than through a simple static link because it needs coordinated services to run fully.</p>
                <ul class="detail-list">
                    <li>Best access path: container-based hosting or local Docker review.</li>
                    <li>Evidence included: mailbox preview, stack summary, seeded-data explanation, and hosting guidance.</li>
                    <li>Reviewer takeaway: this project demonstrates integrated systems thinking and database work.</li>
                </ul>
            `,
            outcomes: ["PLO 1", "PLO 3", "PLO 4", "PLO 5", "PLO 7", "PLO 8", "PLO 10", "PLO 11", "PLO 13", "PLO 14"],
            skills: ["Communication", "Critical Thinking & Problem Solving", "Information Management", "Interpersonal", "Personal"],
            defaultStatus: "Needs a container host",
            defaultHosting: "Container host",
            defaultNote: "Publish the PHP, Node, and Postgres stack on a container platform, then add the public URL to projects-config.js.",
            interactiveHTML: `
                <div class="large-demo modal-mailbox">
                    <div class="mailbox-header">Campus Mailbox</div>
                    <div class="mailbox-layout">
                        <div class="mailbox-list">
                            <div class="mailbox-item">Welcome to your inbox</div>
                            <div class="mailbox-item active">Assignment reminder</div>
                            <div class="mailbox-item">Team update</div>
                        </div>
                        <div class="mailbox-detail">
                            <strong>Assignment reminder</strong>
                            <span>Test the login, mail list, and create-mail flow before submitting.</span>
                        </div>
                    </div>
                </div>
            `,
        },
        "5": {
            slug: "textual",
            title: "Textual Pokedex",
            summary: "Python Textual app that fetches Pokemon data and renders the interface in the terminal or the browser.",
            tags: ["Python", "Textual", "Async", "Rich Pixels"],
            overviewHtml: `
                <p>This project uses Textual widgets, reactive state, and async data fetching to look up Pokemon by ID and render both image and stat information inside a terminal interface.</p>
                <p>Because the project exposes <code>app = PokeApp()</code>, it can also be served through <code>textual serve</code> and reviewed in a browser.</p>
            `,
            reflectionHtml: `
                <p>I learned how to work in a UI model that is completely different from browser-first development. That pushed me to understand event flow, reactive state, and component updates more deeply.</p>
                <p>This project shows that I can adapt quickly, learn unfamiliar tools, and still build an interface that is functional and presentable.</p>
                <ul class="detail-list">
                    <li>I practised async data fetching and reactive widget updates in a new framework.</li>
                    <li>I improved my confidence in reading documentation and applying emerging tools independently.</li>
                    <li>I demonstrated that my skills extend beyond the most common classroom stack.</li>
                </ul>
            `,
            accessHtml: `
                <p>This project is presented with a live-style terminal preview and hosting notes because it uses a Python runtime rather than a typical static or Node deployment path.</p>
                <ul class="detail-list">
                    <li>Best access path: Python host running <code>textual serve</code>.</li>
                    <li>Evidence included: terminal preview, stack summary, browser-serving note, and runtime guidance.</li>
                    <li>Reviewer takeaway: this project highlights adaptability and willingness to learn new tools.</li>
                </ul>
            `,
            outcomes: ["PLO 2", "PLO 4", "PLO 6", "PLO 9", "PLO 10", "PLO 11", "PLO 12"],
            skills: ["Communication", "Critical Thinking & Problem Solving", "Information Management", "Personal"],
            defaultStatus: "Needs a Python host",
            defaultHosting: "Python app host",
            defaultNote: "Run the project with textual serve on a Python host, then paste the public URL into projects-config.js.",
            interactiveHTML: `
                <div class="large-demo modal-terminal">
                    <div class="terminal-header">textual serve main.py</div>
                    <div class="terminal-log">
                        <div>Enter Pokemon ID</div>
                        <div class="accent">Loading #25...</div>
                        <div>Name: pikachu</div>
                        <div>Height: 4</div>
                        <div>Types: electric</div>
                    </div>
                </div>
            `,
        },
    };

    function buildSiblingSubdomainUrl(slug) {
        if (!slug || currentLabels.length < 2) {
            return "";
        }
        if (currentLabels.length === 2) {
            return `${currentProtocol}//${slug}.${currentHost}`;
        }
        if (currentLabels[0] === "portfolio" || currentLabels[0] === "www") {
            return `${currentProtocol}//${slug}.${currentLabels.slice(1).join(".")}`;
        }
        return "";
    }

    function buildLocalUrl(localPort) {
        if (!localPort || !currentHost) {
            return "";
        }

        const localProtocol = currentHost === "localhost" || isIpv4Host(currentHost)
            ? "http:"
            : currentProtocol;

        return `${localProtocol}//${currentHost}:${localPort}`;
    }

    function getStatusTone(status) {
        const lower = status.toLowerCase();
        if (lower.includes("ready")) return "ready";
        if (lower.includes("local")) return "local";
        return "needs";
    }

    function getProjectRecord(id) {
        const project = projectsData[id];
        const runtime = runtimeProjectLinks[project.slug] || {};
        const launchUrl = runtime.liveUrl || buildSiblingSubdomainUrl(project.slug) || buildLocalUrl(runtime.localPort) || safeCurrentOrigin || "";

        return {
            ...project,
            launchUrl,
            status: runtime.status || project.defaultStatus,
            hosting: runtime.hosting || project.defaultHosting,
            note: runtime.note || project.defaultNote,
        };
    }

    const modal = document.getElementById("project-modal");
    const modalClose = document.querySelector(".modal-close");
    const cards = document.querySelectorAll(".project-card");
    const launchLink = document.getElementById("modal-launch-link");
    const launchStatus = document.getElementById("modal-launch-status");
    const hostingNote = document.getElementById("modal-hosting-note");
    const tabButtons = document.querySelectorAll(".tab-btn");
    const tabPanels = document.querySelectorAll(".tab-content");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) entry.target.classList.add("visible");
        });
    }, { threshold: 0.12 });

    document.querySelectorAll(".fade-up").forEach((element) => observer.observe(element));

    function renderBadgeList(items) {
        return `<div class="linked-items">${items.map((item) => `<span class="linked-chip">${item}</span>`).join("")}</div>`;
    }

    function renderOutcomesSection() {
        const outcomesGrid = document.getElementById("outcomes-grid");
        const skillsGrid = document.getElementById("skills-grid");

        outcomesGrid.innerHTML = outcomeCatalog.map((outcome) => {
            const matchingProjects = Object.values(projectsData).filter((project) => project.outcomes.includes(outcome.id));
            return `
                <article class="outcome-card fade-up">
                    <div class="outcome-card-header">
                        <span class="mini-badge">${outcome.id}</span>
                        <span class="coverage-count">${matchingProjects.length} projects</span>
                    </div>
                    <h3>${outcome.title}</h3>
                    <p>${outcome.summary}</p>
                    ${renderBadgeList(matchingProjects.map((project) => project.title))}
                </article>
            `;
        }).join("");

        skillsGrid.innerHTML = employabilitySkills.map((skill) => {
            const matchingProjects = Object.values(projectsData).filter((project) => project.skills.includes(skill.id));
            return `
                <article class="skill-card fade-up">
                    <div class="outcome-card-header">
                        <span class="mini-badge">${skill.id}</span>
                        <span class="coverage-count">${matchingProjects.length} projects</span>
                    </div>
                    <p>${skill.summary}</p>
                    ${renderBadgeList(matchingProjects.map((project) => project.title))}
                </article>
            `;
        }).join("");

        document.querySelectorAll(".outcome-card.fade-up, .skill-card.fade-up").forEach((element) => observer.observe(element));
    }

    function activateTab(targetId) {
        tabButtons.forEach((button) => button.classList.toggle("active", button.getAttribute("data-target") === targetId));
        tabPanels.forEach((panel) => panel.classList.toggle("active", panel.id === targetId));
    }

    function setLaunchState(project) {
        launchStatus.textContent = project.status;
        launchStatus.className = `status-pill ${getStatusTone(project.status)}`;

        if (project.launchUrl) {
            launchLink.href = project.launchUrl;
            launchLink.textContent = "Open Live Build";
            launchLink.classList.remove("btn-disabled");
            launchLink.setAttribute("aria-disabled", "false");
            launchLink.style.pointerEvents = "";
        } else {
            launchLink.href = "#deployment";
            launchLink.textContent = "Add Live URL First";
            launchLink.classList.add("btn-disabled");
            launchLink.setAttribute("aria-disabled", "true");
            launchLink.style.pointerEvents = "none";
        }

        hostingNote.textContent = `${project.hosting}: ${project.note}`;
    }

    function decorateCards() {
        cards.forEach((card) => {
            const project = getProjectRecord(card.getAttribute("data-id"));
            const statusNode = card.querySelector(".project-meta .status-pill");
            const hostingNode = card.querySelector(".project-meta .project-hosting");

            if (statusNode) {
                statusNode.textContent = project.status;
                statusNode.className = `status-pill ${getStatusTone(project.status)}`;
            }

            if (hostingNode) {
                hostingNode.textContent = project.hosting;
            }
        });
    }

    function getFocusableElements() {
        return Array.from(modal.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])"))
            .filter((element) => !element.hasAttribute("disabled"));
    }

    function handleModalTabKey(event) {
        if (!modal.classList.contains("active") || event.key !== "Tab") {
            return;
        }

        const focusable = getFocusableElements();
        if (!focusable.length) {
            return;
        }

        const first = focusable[0];
        const last = focusable[focusable.length - 1];

        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    function openProject(card) {
        const project = getProjectRecord(card.getAttribute("data-id"));
        lastFocusedCard = card;

        document.getElementById("modal-title").innerText = project.title;
        document.getElementById("modal-summary").innerText = project.summary;
        document.getElementById("modal-overview").innerHTML = project.overviewHtml;
        document.getElementById("modal-reflection").innerHTML = project.reflectionHtml;
        document.getElementById("modal-outcomes").innerHTML = `
            <p>This project contributes to the following Ontario Computer Programming and Analysis outcomes and employability skill areas.</p>
            <div class="panel-block">
                <p class="detail-heading">Program learning outcomes</p>
                ${renderBadgeList(project.outcomes)}
            </div>
            <div class="panel-block">
                <p class="detail-heading">Employability skills</p>
                ${renderBadgeList(project.skills)}
            </div>
        `;
        document.getElementById("modal-access").innerHTML = project.accessHtml;
        document.getElementById("modal-interactive").innerHTML = project.interactiveHTML;
        document.getElementById("modal-tags").innerHTML = project.tags.map((tag) => `<span class="tag">${tag}</span>`).join("");

        setLaunchState(project);
        activateTab("overview-tab");

        modal.classList.add("active");
        modal.setAttribute("aria-hidden", "false");
        document.body.style.overflow = "hidden";
        modalClose.focus();
    }

    function closeModal() {
        modal.classList.remove("active");
        modal.setAttribute("aria-hidden", "true");
        document.body.style.overflow = "";
        if (lastFocusedCard) {
            lastFocusedCard.focus();
        }
    }

    cards.forEach((card) => {
        card.addEventListener("click", () => openProject(card));
        card.addEventListener("keydown", (event) => {
            if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                openProject(card);
            }
        });
    });

    modalClose.addEventListener("click", closeModal);
    document.querySelector(".modal-backdrop").addEventListener("click", closeModal);

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && modal.classList.contains("active")) {
            closeModal();
        }
        handleModalTabKey(event);
    });

    tabButtons.forEach((button) => {
        button.addEventListener("click", () => activateTab(button.getAttribute("data-target")));
    });

    decorateCards();
    renderOutcomesSection();
});
