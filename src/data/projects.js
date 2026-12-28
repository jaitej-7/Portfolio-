import GridImg from '../assets/Grid.webp';
import QuantumImg from '../assets/Quantum Design system.webp';
import QuantumVarsImg from '../assets/Variables setup in Figma Console.webp';
import QuantumComponentsImg from '../assets/omponetsitems.webp';
import GradArenaImg from '../assets/GradArena.webp';
import HireSyncMockupImg from '../assets/hiresync_mockup.webp';
import HireSyncEmpathyMap from '../assets/hiresync_empathy_map.webp';

import HireSyncWireframesImg from '../assets/hiresync_wireframes.webp';
import Case1AfterImg from '../assets/hiresync/Case-1 after.webp';
import Case2Img from '../assets/hiresync/Case 2.webp';
import Case3Img from '../assets/hiresync/Case-3.webp';
import Case4Img from '../assets/hiresync/Case 04.webp';
import AITrustImg from '../assets/hiresync/Designing for AI Trust.webp';
import WebsiteImg from '../assets/hiresync/Website.webp';
import Quantum3TierImg from '../assets/3-tire-arichiture-design-system-figma.webp';
import QuantumComponentsSetupImg from '../assets/quantum_components_setup.webp';
import QuantumUIAuditImg from '../assets/UI-audit-inconsistency-UX-Design.webp';
// import SmartAIHRImg from '../assets/SmartAIHR.png';
// import KrishitantrickImg from '../assets/Krishitantrick.png';
export const projects = [
    {
        id: "quantum",
        image: QuantumImg,
        title: "Quantum Design System",
        category: "Design Systems, Infrastructure",
        tagline: "Scaling 5 products from one shared Figma system",
        description: "A tokenized Figma design system that unified 5+ products, cut dev time by 70%, and brought WCAG AA compliance out of the box.",
        role: "Design System Lead",
        timeline: "Ongoing (Est. 2024)",
        goal: "Replace siloed UI components with one scalable, multi-brand design system.",
        challenge: `<h4 class="text-xl font-extrabold text-gray-900 mb-2">The Problem</h4>
As the product suite grew, teams built components in silos. That created a <mark>40% variance in visual styles</mark> and doubled developer build time.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">Who Felt It</h4>
• <mark>Designers:</mark> Kept rebuilding the same buttons, inputs, and cards.
• <mark>Developers:</mark> Got vague specs with no reusable code.
• <mark>Users:</mark> Saw inconsistent patterns moving between products.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">The Goal</h4>
Build one source of truth in Figma that supports responsive layouts, future brand themes, and <mark>WCAG AA compliance</mark> across 2,000+ components.`,
        solution: `<h4 class="text-xl font-extrabold text-gray-900 mb-2">How We Built It</h4>
Built from the ground up using Figma variables, modes, and strict component properties.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">1. 3-Tier Variable Architecture</h4>
Created <mark>300 connected variables across 4 collections</mark>: Brands (142), Alias (79), Mapping (39), and Responsive (40).

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">2. Type &amp; Spacing Scale</h4>
Mapped headings and body sizes directly to variables, plus a consistent 1px–64px spacing scale so designers stop guessing pixel values.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">3. Component Library</h4>
Scaled to <mark>2,288 components</mark> organized into <mark>916 component sets</mark>, built strictly from reusable atomic parts.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">4. Responsive Modes</h4>
Used Figma Modes (Desktop, Tablet, Mobile) so breakpoints, grids, and spacing adapt automatically.`,
        decisions: `<h4 class="text-xl font-extrabold text-gray-900 mb-2">Key Decisions</h4>

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">1. Three-Tier Tokens</h4>
Separated variables into Brands, Alias, and Mapping. Swapping a brand theme now means updating mappings instead of editing individual components.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">2. Semantic Naming</h4>
Named tokens by purpose (like \`surface/primary\` and \`text/action\`) instead of raw hex values so Figma matches React/CSS code cleanly.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">3. Strict Component Properties</h4>
Used boolean, text, and variant properties to cut down detached instances and keep everyone using the system correctly.`,
        placeholders: {
            challenge: `img:${QuantumUIAuditImg}`,
            solution: `img:${Quantum3TierImg}`,
            decisions: `img:${QuantumComponentsSetupImg}`
        },
        features: [
            { title: "3-Tier Variables", description: "300 variables across Brands, Alias, Mapping, and Responsive collections." },
            { title: "Component Library", description: "2,288 components organized into 916 component sets." },
            { title: "Responsive Modes", description: "Desktop, Tablet, and Mobile layouts adapt automatically via Figma Modes." },
            { title: "Semantic Tokens", description: "Purpose-based naming that maps cleanly to CSS and React." },
            { title: "WCAG AA Contrast", description: "Color and sizing tokens pass accessibility checks out of the box." },
            { title: "Tokenized Icons", description: "Consistent icon set wired directly to semantic color states." }
        ],
        useCases: [
            {
                title: "Swapping Themes in Minutes",
                complexContext: "Each product team defined colors and spacing locally. A brand refresh meant manually updating hundreds of overrides across 5 products.",
                simpleSolution: "With Brand, Alias, and Mapping token layers, a full theme swap now takes minutes instead of weeks.",
                image: Quantum3TierImg
            },
            {
                title: "One Frame for Every Breakpoint",
                complexContext: "Designers duplicated screens for Desktop, Tablet, and Mobile, and the three versions quickly drifted out of sync.",
                simpleSolution: "Binding spacing and grids to Figma Modes lets a single component adapt across all three breakpoints automatically.",
                image: QuantumComponentsSetupImg
            }
        ],
        showcase: [
            QuantumVarsImg,
            QuantumComponentsImg
        ],
        impact: [
            "70% faster development for new features",
            "100% visual consistency across 5+ products",
            "30% faster designer-to-developer handoff",
            "WCAG AA contrast built in out of the box"
        ],
        learnings: `<h4 class="text-xl font-extrabold text-gray-900 mb-2">Key Takeaways</h4>
1. <mark>Start With Token Architecture:</mark> Planning the 3-tier variable setup upfront saved hundreds of hours later.
2. <mark>Adoption Needs Docs:</mark> Clear documentation and short team workshops mattered just as much as the components themselves.
3. <mark>Name Tokens With Devs:</mark> Involving engineers early kept Figma variables aligned with the actual CSS/React codebase.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">Next Time</h4>
I would add automated Figma-to-GitHub token syncing earlier instead of updating tokens manually during rollout.`,
        link: "https://www.figma.com/proto/SFp3cT2KQ3c9Hhx30Y0OhV/Portfolio?page-id=0%3A1&node-id=100-193"
    },
    {
        id: "hiresync",
        image: HireSyncMockupImg,
        title: "G A HireSync",
        category: "Enterprise SaaS, AI Recruitment",
        tagline: "Making enterprise hiring faster, clearer, and easier to navigate.",
        description: "Redesigned a recruitment platform for 5 user roles — cutting clutter, speeding up candidate screening, and making AI scores easy to trust.",
        role: "Lead Product Designer",
        timeline: "12 Weeks",
        goal: "Simplify hiring workflows for 5 user roles inside one clean workspace.",
        challenge: `<h4 class="text-xl font-extrabold text-gray-900 mb-2">The Problem</h4>
Five different user roles shared one cluttered platform. Recruiters constantly jumped between screens, struggled with dense data, and wasted time scheduling interviews.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">The Goal</h4>
Cut visual clutter, speed up candidate submissions, and make every workflow easy to scan and act on.`,
        solution: `<h4 class="text-xl font-extrabold text-gray-900 mb-2">How We Solved It</h4>
I led the UX end-to-end with PMs and engineers, keeping the process simple and focused on real recruiter habits.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">1. Research</h4>
Interviewed <mark>12 recruiters</mark> and found the biggest slowdown happened during screening because candidate data was scattered everywhere.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">2. Simpler Navigation</h4>
Ran card sorting to flatten the menu. Pipeline, Candidates, and AI Tools are now <mark>one click away</mark> from the dashboard.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">3. Testing & Pivot</h4>
Tested prototypes with 5 recruiters. They ignored the separate "AI Insights" tab, so we moved AI suggestions <mark>directly inside each candidate card</mark>.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">4. Fast Iteration</h4>
Shipped quick UI fixes directly in sprints, tested multi-party flows with managers before coding, and designed clear loading states for AI match scores.`,
        decisions: `<h4 class="text-xl font-extrabold text-gray-900 mb-2">Key Decisions</h4>

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">1. Data Tables over Kanban</h4>
Enterprise recruiters manage hundreds of candidates at once. Clean, filterable tables with bulk actions beat Kanban boards for speed.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">2. Explainable AI Scores</h4>
Added a simple <mark>"Why this score?"</mark> tooltip showing matched keywords. Showing the reasoning increased AI feature adoption by <mark>40%</mark>.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">3. Accessible Design System</h4>
Used Inter typography, WCAG AA contrast, and a 4pt spacing grid in Figma so dense screens stay comfortable to read.`,
        placeholders: {
            challenge: `img:${HireSyncEmpathyMap}`
        },
        uxLaws: [
            {
                law: "Miller's Law & Jakob's Law",
                context: "Active Jobs Board",
                problem: "Dozens of job cards showed too many details at once, making it hard to scan.",
                solution: "Grouped jobs into simple category tabs (Tech, Marketing, Sales) with familiar sorting and filter controls.",
                reduction: "40% faster visual search time.",
                image: Case1AfterImg
            },
            {
                law: "Zeigarnik Effect & Hick's Law",
                context: "Send Profiles to Clients",
                problem: "Recruiters copied bios, attached resumes, and searched for client contacts by hand.",
                solution: "Built one unified send panel that pulls candidate highlights, links the right resume, and lets recruiters send in seconds.",
                reduction: "2.5x faster candidate submissions.",
                image: Case2Img
            },
            {
                law: "Aesthetic-Usability & Miller's Law",
                context: "Client Shortlisting",
                problem: "Comparing too many candidates side-by-side caused decision fatigue.",
                solution: "Capped side-by-side comparisons at 3 profiles with clear color-coded match gauges.",
                reduction: "30% less decision fatigue.",
                image: Case3Img
            },
            {
                law: "Common Region & Fitts's Law",
                context: "Manager Workload Allocation",
                problem: "Managers struggled to spot stalled jobs and reassign recruiters quickly.",
                solution: "Grouped jobs inside clear cards, suggested only the top 3 matching recruiters, and enlarged action buttons to 44px.",
                reduction: "50% fewer clicks to reassign tasks.",
                image: Case4Img
            }
        ],
        features: [
            { title: "Interview Scheduler", description: "Clear calendar slots with 44px mobile touch targets — cut booking errors by 45%." },
            { title: "Guided Onboarding", description: "Broke client signup into short, simple steps — reduced drop-off by 35%." },
            { title: "Actionable Notifications", description: "Placed key actions right next to each alert — cut response time by 60%." }
        ],
        useCases: [
            {
                title: "One View for the Whole Pipeline",
                complexContext: "Recruiters kept 15+ tabs open to check resumes, scores, and emails for a single role.",
                simpleSolution: "Designed a split-screen table with an embedded AI panel so resumes, match breakdowns, and actions live in one view.",
                image: Case1AfterImg
            },
            {
                title: "Making AI Easy to Trust",
                complexContext: "Recruiters ignored '95% Match' scores because they couldn't tell how the AI calculated them.",
                simpleSolution: "Added a 'Why this score?' breakdown that highlights matched keywords right on the resume — boosting AI adoption by 40%.",
                image: AITrustImg
            }
        ],
        showcase: [
            WebsiteImg,
            Case2Img,
            Case3Img,
            Case4Img
        ],
        impact: [
            "35% less onboarding drop-off",
            "2.5x faster resume submissions",
            "45% fewer calendar booking errors",
            "40% faster candidate screening",
            "85% positive SUS score in beta"
        ],
        learnings: `<h4 class="text-xl font-extrabold text-gray-900 mb-2">Key Takeaways</h4>
1. <mark>Balance Density with Clarity:</mark> Power users need data, not empty space — good grouping keeps it readable.
2. <mark>Trust Makes AI Useful:</mark> Users skip AI results they can't understand. Simple explanations drive adoption.
3. <mark>Design + Code Together:</mark> Building the HireSync website frontend myself removed handoff friction and kept the final product true to the design.

<h4 class="text-xl font-extrabold text-gray-900 mt-6 mb-2">Next Time</h4>
I would run month-long diary studies to see how recruiters use the tool across a full hiring cycle.`
    },
    {
        id: "gradarena",
        image: GradArenaImg,
        title: "GradArena",
        category: "EdTech, AI Assessment",
        tagline: "Calm, secure online proctoring built for high-stakes student exams",
        description: "An AI-based proctored assessment platform designed to conduct secure, scalable online tests for students and graduates.",
        role: "Product Designer & Frontend Developer",
        timeline: "4 Months",
        goal: "Secure Scalability",
        challenge: `Context & The Core Problem:
Traditional assessment methods were vulnerable to cheating and difficult to scale for thousands of students simultaneously. On the user side, the experience of being monitored often caused immense stress, leading to poor test performance.

The Dual Challenge:
1. Application Side: Design a proctored environment that is secure but doesn't feel like a high-anxiety interrogation room.
2. Marketing/Web Side: The company needed a complete, high-converting marketing website to sell the platform to universities, but there was a massive disconnect between the design and development teams.`,
        solution: `Bridging Design and Development:
For the core product, I contributed to the UI/UX of the proctored assessment application, focusing on a clean, distraction-free interface that prioritized student concentration while maintaining strict monitoring capabilities behind the scenes.

Taking Ownership of the Website:
As a UI/UX Designer, I noticed the constant friction and "lost-in-translation" moments between design handoffs and frontend execution. To bridge this gap, I took full ownership of not just designing, but also actively developing the complete GradArena marketing website. This ensured pixel-perfect implementation, smooth micro-interactions, and a significantly faster go-to-market timeline.`,
        decisions: `Key Decisions & Trade-offs:

1. Developing the Site Myself:
Decision: Instead of handing off Figma files and waiting for developers, I wrote the frontend code for the website myself.
Why: <mark>Bridging the gap between design and development.</mark> It eliminated endless QA loops and allowed me to implement complex scroll animations exactly as I envisioned them.

2. Application UI - Reducing Anxiety:
Decision: We intentionally hid complex AI monitoring metrics from the student's view, opting for a minimalist, calming UI.
Why: <mark>Stress reduction improves performance.</mark> Students only see what they need to answer the question, while the AI proctor runs silently in the background.`,
        features: [
            { title: "End-to-End Execution", description: "Led the UI/UX design and took full ownership of the frontend development for the marketing website to ensure a pixel-perfect result." },
            { title: "AI Proctoring UI", description: "Designed specific portions of the secure, real-time monitoring application to ensure integrity without being intrusive." },
            { title: "Focused Assessment Interface", description: "A minimalist UI to help students stay concentrated and reduce testing anxiety." }
        ],

        impact: [
            "100% Pixel-Perfect Implementation achieved by developing it myself",
            "50% Faster Student Onboarding",
            "99.9% Integrity Rate in proctored sessions",
            "80% Reduction in stress levels reported in user testing"
        ],
        learnings: `Reflections & Key Takeaways:
1. <mark>Designers Who Code Have Superpowers:</mark> Taking on the development of the website proved that when a designer understands code and leverages advanced AI coding agents like Antigravity, the friction of handoff completely disappears. The final product matched the Figma file 1:1, built in record time.
2. <mark>Empathy in High-Stress Environments:</mark> Designing the proctoring application taught me how to balance enterprise security requirements with profound empathy for the stressed-out end user.`,
        link: "https://www.figma.com/proto/SFp3cT2KQ3c9Hhx30Y0OhV/Portfolio?page-id=0%3A1&node-id=110-399"
    },
    {
        id: "the-grid",
        image: GridImg,
        title: "GA GRID",
        category: "Enterprise • Operations",
        tagline: "Connecting the Dots of Digital Operations",
        description: "An intelligent operational system that unifies tasks, teams, and timelines. The Grid replaces fragmented tools with a centralized workspace that understands the relationship between people and their work.",
        role: "Product Designer / UI & UX Designer",
        timeline: "6 Months",
        goal: "Unified Operations",
        challenge: `Context & The Core Problem:
Digital service organizations manage a huge amount of operational work every day—client requests, recurring services, team assignments, deadlines, timesheets, approvals, hosting and domain renewals, and project updates. The problem wasn't a lack of tools. The problem was fragmentation.

Work was spread across different workflows, making it difficult to understand the complete relationship between: Client → Service → Task → Team Member → Time → Approval → Delivery. Managers needed organizational visibility, Team Leads needed control, Staff needed clarity, and Clients needed progress updates—all without exposing unnecessary complexity.

The Goal:
Design a centralized Digital Operations & Productivity System (DOMS) that brings the entire service-delivery lifecycle into one connected platform.`,
        solution: `Strategic Decisions & Information Architecture:
I approached GA Grid as an operations problem rather than a dashboard problem. The first step was understanding how different roles interact with the same piece of work. We established different information priorities for Managers, Team Leads, Staff, and Clients.

Instead of exposing every feature equally, the architecture was organized around the user's operational context. We defined the core workflow: Client → Subscription → Service → Task → Assignee → Time → Review → Approval. This allowed tasks to carry their operational context and established the foundation for automation-first thinking.`,
        decisions: `Key UX Decisions & Trade-offs:

1. Contextual Workspaces over Isolated Modules
Decision: Organize work around Workspaces, Clients, and Projects rather than forcing users to navigate between disconnected modules.
Why: <mark>Context reduces cognitive load.</mark> Keeping context accessible helps users understand why the task exists, not just what the task says.

2. Role-Based Dashboards over One Universal Dashboard
Decision: Create different dashboard experiences based on user responsibility.
Why: <mark>Different users need different definitions of "Important".</mark> Showing everyone the same information would create unnecessary cognitive load.

3. Tasks + Timesheets as One Connected Workflow
Decision: Connect task execution directly with time tracking.
Why: <mark>Reduces duplicate entry.</mark> It creates more meaningful operational data by connecting "What did I work on?" with "How much time did I spend?"`,
        features: [
            { title: "Role-Based Operations Dashboard", description: "Designed dashboard experiences around the actual responsibilities of Managers, Team Leads, Staff Members, and Clients." },
            { title: "Connected Timesheet Workflow", description: "Connected time tracking with task execution so work hours can be associated directly with the work being performed." },
            { title: "Subscription-Driven Operations", description: "Established the relationship between client subscriptions, services, and recurring operational tasks for automated task generation." }
        ],
        useCases: [
            {
                title: "Simplifying Operational Complexity",
                complexContext: "GA Grid connects multiple layers of business operations. If each layer required a separate navigation path, users would constantly jump between screens.",
                simpleSolution: "I structured the experience around contextual relationships. When users interact with a task, they can instantly understand its relationship to the workspace, project, client, assignee, and time.",
                image: GridImg
            },
            {
                title: "Designing for Multiple Roles",
                complexContext: "A Manager needs business health. A Team Lead needs delivery. Staff needs today's work. Clients need progress. A universal dashboard would fail them all.",
                simpleSolution: "I designed the information architecture around role-specific priorities while maintaining a shared underlying data model.",
                image: GridImg
            }
        ],
        showcase: [
            GridImg
        ],
        impact: [
            "4-to-1 Consolidated tools into a centralized operational workspace",
            "Zero Context switching by connecting execution data with clients",
            "100% Scalable, automation-ready architecture established for tasks",
            "4 Roles clarified with distinct dashboard experiences"
        ],
        learnings: `Reflections & Key Takeaways:
1. <mark>Enterprise UX is about Context, Not Just Data:</mark> The challenge wasn't simply displaying more data; it was helping users understand why the information matters and how it connects to their work.
2. <mark>Automation Should Remove Work, Not Add Complexity:</mark> The strongest automation opportunities come from removing repetitive actions. The interface should make the automated workflow feel natural.
3. <mark>Design for the System, Not Just the Screen:</mark> Complex B2B products cannot be designed screen-by-screen. The strongest UX decisions came from understanding the relationships between entities first.

What I'd do differently:
If I had more time, I would take GA Grid further into predictive and autonomous operations. The next evolution would be an AI Operations layer capable of identifying workload imbalance, predicting delayed tasks, and surfacing operational risks before they become problems.`,
        link: "https://www.figma.com/proto/SFp3cT2KQ3c9Hhx30Y0OhV/Portfolio?page-id=0%3A1&node-id=110-399"
    }
];
