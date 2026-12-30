export const PROFILE = {
  name: "Akshay Wadhi",
  email: "akshaywadhi.dev@gmail.com",
  phone: "+91 97665 75145",
  linkedin: "https://www.linkedin.com/in/akshaywadhi/",
  github: "https://github.com/akshaywadhi",
  cvUrl: "https://github.com/akshaywadhi/test/raw/main/AkshayWadhi.pdf",
  web3formsKey: "17be182f-b4e2-4fa1-8666-d26c9e77aacf",
};

export const VIEWS = ["home", "work", "atlas", "ember", "about", "freelance", "contact"];

export const NAV = [
  { id: "home", label: "Home" },
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "freelance", label: "Freelance", accent: true },
  { id: "contact", label: "Contact" },
];

// Which nav tab is highlighted for each view.
export const NAV_OF = {
  home: "home",
  work: "work",
  atlas: "work",
  ember: "work",
  about: "about",
  freelance: "freelance",
  contact: "contact",
};

export const TICKER = [
  ["215", "API operations"],
  ["42", "data models · 48 migrations"],
  ["18", "ERP modules"],
  ["61", "ERP data models"],
  ["29", "notification types"],
  ["112", "app routes"],
  ["5", "website templates"],
  ["1.37 s", "menu usable on 4G"],
  ["225 KB", "guest bundle budget"],
  ["90%", "per-file coverage gate"],
  ["7", "roles, 7 dashboards"],
];

export const PROOF = [
  { value: "2,900+", label: "automated tests on the restaurant platform" },
  { value: "453", suffix: "/455", label: "of its commits are mine" },
  { value: "~1,000", label: "commits as top contributor to the school ERP" },
  { value: "150+", label: "developers I've trained in the MERN stack" },
];

const shot = (file, w, h, alt, caption) => ({ src: `assets/work/${file}`, w, h, alt, caption });

export const SCREENS = {
  atlas: [
    shot("atlas-dashboard.webp", 1600, 1000, "School ERP admin dashboard with student, staff, fee and salary summaries, an attendance chart and upcoming birthdays", "Admin dashboard: fees, salaries, attendance and expenses for the month"),
    shot("atlas-class-report.webp", 1600, 989, "Class report with section occupancy, exam results pie chart, fee collection and syllabus coverage", "Class report: occupancy, results and fee collection for one class"),
    shot("atlas-fees.webp", 1600, 639, "Fee collection table listing students with paid and pending status for November", "Fee collection, with dues carried over from earlier sessions"),
    shot("atlas-payroll.webp", 1600, 889, "Payroll salary report with totals and a monthly salary trend chart", "Payroll reports: generated, disbursed and pending salaries"),
    shot("atlas-roles.webp", 1600, 611, "Roles table listing finance, teacher, student, parent and driver roles", "Roles that drive page-level permissions across UI and API"),
    shot("atlas-id-cards.webp", 1600, 657, "Four printed student ID cards for a demo school", "ID cards generated from the template designer"),
  ],
  ember: [
    shot("ember-dashboard.webp", 1600, 833, "Restaurant owner dashboard with sales, orders, cancellations, top dishes and the last seven days", "Owner dashboard, updating live as orders and payments come in"),
    shot("ember-manager.webp", 1600, 700, "Manager tonight view with orders, kitchen, approvals and sales tiles", "Manager's \"Tonight\" view: kitchen pace, approvals and open alerts"),
    shot("ember-orders.webp", 1600, 1000, "Orders table with order numbers, tables, statuses and amounts", "Every order with its table, status and who placed it"),
    shot("ember-floor.webp", 1600, 694, "Tables and QR codes screen with table cards for the ground floor", "Tables and QR codes: one permanent code per table"),
  ],
  emberPhone: [
    shot("ember-site-phone.webp", 600, 1298, "Restaurant website home page on a phone with menu highlights", "The restaurant's own website"),
    shot("ember-menu-phone.webp", 600, 1298, "Menu page on a phone with categories and add buttons", "Menu with veg marks and live availability"),
    shot("ember-otp-phone.webp", 600, 1298, "Six-digit code entry screen for a guest joining a table", "Guest sign-in: a 6-digit code, no app"),
  ],
};
