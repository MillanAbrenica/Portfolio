// Initial content, merged from all resumes (General resume = base, no duplicates).
export const PROFILE = {
  name: "Mac Millan Mayuga Abrenica",
  headline: "BSIT Student · Business Analytics",
  status: "Open for OJT placement",
  summary:
    "Third-year BSIT student majoring in Business Analytics, looking for an OJT placement. Through our capstone and two live web systems I led, I have worked on database design, web development, and reporting. Certified IT Specialist - Data Analytics. I am comfortable picking up new tools and working in a team, and I want real experience in an IT setting.",
  location: "Sampaga, Balayan, Batangas, Philippines",
  email: "0918millan@gmail.com",
  phone: "0977-241-2273",
  languages: "English (working proficiency), Filipino / Tagalog (native)",
  github: "",
  linkedin: "",
};

export const PROJECTS = [
  {
    title: "CPAce",
    role: "Adaptive Board Exam Review System",
    kind: "Capstone Project",
    stack: "PHP/Laravel, MySQL, Vue.js, Python",
    link: "",
    bullets: [
      "Designed the normalized MySQL database (65 tables and counting) that stores student answers, scores, and review history for the adaptive features.",
      "Helped build the logic that picks practice questions based on student performance (spaced repetition and weakness detection).",
      "Worked on the Laravel backend API, including token-based authentication, and tested endpoints in Postman.",
    ].join("\n"),
    sort: 1,
  },
  {
    title: "A.N.G Garden",
    role: "Online Store and Management System · Lead Developer",
    kind: "Live System",
    stack: "PHP, MySQL, Hostinger",
    link: "anggarden.site",
    bullets: [
      "Built and deployed a web system for a family plant shop in Tuy, Batangas that tracked orders and stock by hand.",
      "Built inventory management where stock updates after each confirmed order, with low-stock alerts and filters.",
      "Built the order flow (cart, approval, invoices, status), sales and inventory reports, promos, and a store map.",
    ].join("\n"),
    sort: 2,
  },
  {
    title: "Valorix",
    role: "Loyalty and Rewards System for Rider's Choice · Project Manager & Main Developer",
    kind: "Live System",
    stack: "PHP, MySQL, Tailwind CSS, Chart.js, Leaflet, Hostinger",
    link: "riderschoice.mllsys.com",
    bullets: [
      "Built a loyalty system for a motorcycle repair and parts shop: QR check-in, cashier POS, and 3 role dashboards.",
      "Designed the database around customers, transactions, and a points ledger. Each checkout saves the sale, its items, point updates, and ledger entry in one DB transaction with rollback.",
      "Added admin analytics: RFM customer segmentation, sales trend charts, fraud scoring, and CSV exports.",
    ].join("\n"),
    sort: 3,
  },
];

export const CERTIFICATIONS = [
  { name: "IT Specialist - Data Analytics", issuer: "Certiport / CertNexus / Pearson VUE", status: "Awarded", date: "May 25, 2026", sort: 1 },
  { name: "IT Specialist - Device Configuration and Management", issuer: "Certiport / CertNexus / Pearson VUE", status: "Awarded", date: "December 15, 2025", sort: 2 },
  { name: "Introduction to Data Science", issuer: "Cisco Networking Academy", status: "Completed", date: "November 30, 2025", sort: 3 },
  { name: "Find Insights with AI", issuer: "Cisco Networking Academy", status: "Completed", date: "October 25, 2025", sort: 4 },
  { name: "Data Analytics Essentials", issuer: "Cisco Networking Academy", status: "Completed", date: "May 20, 2025", sort: 5 },
];

export const SKILLS = [
  { category: "Programming Languages", items: "Python, PHP, JavaScript, HTML, CSS", sort: 1 },
  { category: "Databases & SQL", items: "MySQL, SQL (queries, data modeling, normalization, transactions)", sort: 2 },
  { category: "Web & Backend", items: "Laravel, Vue.js, Tailwind CSS, REST APIs (built and tested in Postman), Token-based authentication, React Native (basic)", sort: 3 },
  { category: "Data & Analytics", items: "Data visualization (Chart.js), Dashboards, Reporting, RFM segmentation, Excel", sort: 4 },
  { category: "Tools & Hosting", items: "Git, GitHub, Postman, Hostinger", sort: 5 },
];

export const EDUCATION = [
  {
    degree: "Bachelor of Science in Information Technology - Business Analytics",
    school: "Batangas State University TNEU - ARASOF-Nasugbu Campus, Nasugbu, Batangas, Philippines",
    period: "Expected Graduation: 2027",
    details: "Database Management Systems, Data Analytics, Integrative Programming, Web & Mobile Application Development",
    sort: 1,
  },
];
