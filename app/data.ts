export type Category = 'Full-stack' | 'Data' | 'Desktop' | 'Web';
export type Project = {
 slug: string; title: string; category: Category; description: string; stack: string[];
 repo: string; status: string; visual: string; image?: string; imageAlt?: string;
 problem: string; architecture: string[]; features: string[]; verification: string; next: string[]; attribution?: string;
};
export const projects: Project[] = [
 {
 slug:'tour-booking', title:'Tour Booking Platform', category:'Full-stack', description:'A travel booking workflow connecting a React interface to transactional Spring Boot services and relational persistence.', stack:['React','Spring Boot','Java','H2 / MySQL'], repo:'Tour-Booking', status:'Build & integration tested', visual:'travel',
 problem:'Create a reliable journey from browsing tours to registering and saving a booking.',
 architecture:['React + Vite client','Spring Boot REST controllers','JPA service layer','H2 / MySQL persistence'],
 features:['Browse and create tours','Register and book in one transaction','Hash passwords and omit them from API responses'],
 verification:'Frontend lint and production build passed; backend integration tests passed in the local repository review. Production authentication, authorization and hosted deployment are not implemented.',
 next:['Add authenticated sessions and role-based access','Make booking capacity and availability transactional','Add end-to-end browser tests and deploy a demo']
 },
 {
 slug:'stock-dashboard', title:'Stock Portfolio Dashboard', category:'Data', description:'An interactive analytics dashboard for holdings, unrealized P&L, allocation and historical portfolio estimates.', stack:['Python','Streamlit','pandas','Plotly'], repo:'stock-portfolio-Dashboard', status:'Offline demo tested', visual:'stock',
 problem:'Make portfolio composition and performance easier to understand from manually entered or imported holdings.',
 architecture:['Streamlit interface','DataFrame calculations','Plotly charts','Optional yfinance quotes'],
 features:['CSV import and local holding management','Cost basis and unrealized P&L calculations','Sector and stock allocation charts'],
 verification:'Unit tests and Streamlit app tests passed in offline mode with fictional holdings. Live quote access has not been verified. Historical estimates assume current holdings; this is not broker-level transaction history.',
 next:['Add transaction ledger and realized returns','Add cached quote retrieval with data freshness indicators','Expand import validation and automated tests']
 },
 {
 slug:'student-management', title:'Student Management System', category:'Full-stack', description:'A Java console system for student records, course assignments and atomic fee transactions.', stack:['Java','Spring Boot','JPA','H2 / MySQL'], repo:'Student-Management-System', status:'Integration tested', visual:'student',
 problem:'Manage related student, course and payment records while protecting database consistency.',
 architecture:['Console menu','Spring service layer','JPA repositories','H2 / MySQL'],
 features:['Create, update, list and delete students','Assign courses','Process validated payments and refunds'],
 verification:'Local console execution and integration tests passed. No web interface or hosted database has been verified.',
 next:['Expose authenticated REST endpoints','Build an administrative dashboard','Add reporting, permissions and migration scripts']
 },
 {
 slug:'control-panel', title:'Control Panel', category:'Desktop', description:'A Windows desktop interface exploring custom controls, themes, local settings and event-driven interactions.', stack:['C#','.NET 8','WinForms','GDI+'], repo:'Control-Panel', status:'Windows target builds', visual:'control',
 problem:'Explore a responsive, coherent desktop preferences interface using reusable custom controls.',
 architecture:['WinForms views','Custom toggle and scrollbar controls','Local preferences','Event-driven handlers'],
 features:['Animated controls and focus mode','Persistent settings','Simulated system metrics and dialer'],
 verification:'Windows-targeted compilation passed with no errors or warnings. Interactive Windows execution remains unverified; system metrics and phone actions are simulated.',
 next:['Test UI behavior on Windows','Introduce actual hardware information through supported APIs','Add keyboard navigation and settings tests']
 },
 {
 slug:'auto-engager', title:'Auto Engager Tool', category:'Desktop', description:'A Python workspace for previewing search results and preparing manually reviewed social-media reply drafts.', stack:['Python','Tkinter','X API'], repo:'Auto-Engager-Tool', status:'Offline demo tested', visual:'engager',
 problem:'Create a safe local workflow for finding relevant posts and reviewing draft replies before any manual use.',
 architecture:['Tkinter / CLI interface','Query validation','Offline demo fixtures','Optional read-only X search'],
 features:['Offline searchable sample posts','Prepare and copy a reply draft','Open a selected post for manual review'],
 verification:'Offline CLI and three unit tests passed. Live search needs compatible X API access and has not been verified. No automatic posting, likes, follows or reposts.',
 next:['Add accessible review and search filters','Improve error handling and mock API tests','Review original repository licensing before redistribution'],
 attribution:'Adapted from code by Aditya Kumar Sah. Original-source attribution is retained; redistribution license has not been established.'
 },
 {
 slug:'profile-portfolio', title:'Profile Portfolio', category:'Web', description:'A developer portfolio with typed project data, engineering case studies, accessible navigation and a print-ready Resume.', stack:['Next.js','TypeScript','React','CSS'], repo:'Profile-Portfolio', status:'Build & browser tested', visual:'portfolio',
 problem:'Turn a single-page static portfolio into a maintainable showcase of projects and engineering decisions.',
 architecture:['Next.js App Router','Typed project metadata','Static case-study routes','Static export for GitHub Pages'],
 features:['Filterable project showcase with subtle velocity-responsive card tilt','Expandable local search and contextual Tap Guide','Project case studies, engineering notes and responsive layouts'],
 verification:'Production static export, TypeScript checks and desktop/mobile browser smoke tests passed. GitHub Pages hosting status has not been verified.',
 next:['Review deployment status and add automated release checks','Connect a verified Resume PDF and custom domain','Add deployment automation and performance monitoring']
 }
];

export const notes = [
 {slug:'atomic-booking', title:'Why a booking should be one transaction', tag:'Backend engineering', intro:'What the Tour Booking project teaches about protecting data consistency.', sections:[['The failure scenario','A user record could be saved even when the corresponding booking fails. Treating the operation as one business transaction reduces inconsistent state.'],['The design','Keep registration and booking creation inside a transactional service. Validate inputs and use JPA persistence instead of splitting the operation into separate client calls.'],['Next steps','Add capacity checks with concurrency protection, authentication and integration tests that exercise rollback.']]},
 {slug:'offline-first', title:'Why offline demos make better project tests', tag:'Testing & reliability', intro:'Lessons from testing a Streamlit dashboard with repeatable fictional market data.', sections:[['The challenge','A financial dashboard depends on market data that may be delayed, unavailable or incomplete. Network failures should not prevent a repeatable demo.'],['The approach','Separate calculation functions from the interface and provide clearly labeled fictional fixtures. Test metrics and charts without relying on a market-data provider.'],['Next steps','Add quote timestamps, partial-data handling and a transaction ledger for more accurate historical performance.']]},
 {slug:'static-portfolio', title:'From a single HTML file to a typed portfolio', tag:'Frontend architecture', intro:'How structured content and static routes simplify a growing project showcase.', sections:[['The challenge','As a portfolio grows, duplicated markup makes adding projects and keeping details consistent more difficult.'],['The approach','Use typed project records, reusable React components and statically generated project routes. Static export keeps the host simple.'],['Next steps','Add deployment checks, audited accessibility and an updated Resume once the content has been approved.']]}
];

export const skills = [
 ['Languages','Java','Python','JavaScript','TypeScript','C#'],
 ['Frontend','React','Next.js','HTML & CSS','Axios'],
 ['Backend & databases','Spring Boot','REST APIs','JPA / Hibernate','MySQL','H2'],
 ['Tools & practice','Git & GitHub','Agile / Scrum','Unit testing','Data structures']
];
export const github = 'https://github.com/MastiNai';
export const base = process.env.NEXT_PUBLIC_BASE_PATH || '';
