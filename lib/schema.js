// Single source of truth for the editable sections (used by DB + admin forms).
export const SECTIONS = {
  projects: {
    label: "Projects",
    title: (r) => r.title,
    fields: [
      { name: "title", label: "Project name" },
      { name: "role", label: "Your role" },
      { name: "kind", label: "Type (e.g. Capstone Project, Live System)" },
      { name: "stack", label: "Tech stack (comma separated)" },
      { name: "link", label: "Live link (optional, e.g. anggarden.site)" },
      { name: "bullets", label: "What you did (one bullet per line)", type: "textarea" },
      { name: "sort", label: "Order (1 = first)", type: "number" },
    ],
  },
  certifications: {
    label: "Certifications",
    title: (r) => r.name,
    fields: [
      { name: "name", label: "Certificate name" },
      { name: "issuer", label: "Issuer" },
      { name: "status", label: "Status (Awarded / Completed)" },
      { name: "date", label: "Date (e.g. May 25, 2026)" },
      { name: "file", label: "Certificate file name in public/certificates, no extension (optional, e.g. english-for-it-1)" },
      { name: "sort", label: "Order (1 = first)", type: "number" },
    ],
  },
  skills: {
    label: "Skills",
    title: (r) => r.category,
    fields: [
      { name: "category", label: "Category" },
      { name: "items", label: "Skills (comma separated)", type: "textarea" },
      { name: "sort", label: "Order (1 = first)", type: "number" },
    ],
  },
  education: {
    label: "Education",
    title: (r) => r.degree,
    fields: [
      { name: "degree", label: "Degree" },
      { name: "school", label: "School" },
      { name: "period", label: "Period (e.g. Expected Graduation: 2027)" },
      { name: "details", label: "Relevant coursework / notes", type: "textarea" },
      { name: "sort", label: "Order (1 = first)", type: "number" },
    ],
  },
};

export const PROFILE_FIELDS = [
  { name: "name", label: "Full name" },
  { name: "headline", label: "Headline" },
  { name: "status", label: "Availability badge" },
  { name: "summary", label: "About / summary", type: "textarea" },
  { name: "location", label: "Location" },
  { name: "email", label: "Email" },
  { name: "phone", label: "Phone" },
  { name: "languages", label: "Languages (comma separated)" },
  { name: "github", label: "GitHub URL (optional)" },
  { name: "linkedin", label: "LinkedIn URL (optional)" },
  { name: "facebook", label: "Facebook profile URL, or just your name (optional)" },
];
