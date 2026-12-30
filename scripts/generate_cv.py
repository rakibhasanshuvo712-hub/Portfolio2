"""Generate improved truthful CV PDF for Rakib Hasan Shuvo."""
from reportlab.lib.pagesizes import A4
from reportlab.lib.units import mm
from reportlab.lib.colors import HexColor
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, HRFlowable
from reportlab.lib.styles import ParagraphStyle
from reportlab.lib.enums import TA_LEFT, TA_CENTER

ACCENT = HexColor("#7c3aed")
DARK = HexColor("#111827")
GRAY = HexColor("#4b5563")
LIGHT_BG = HexColor("#f5f3ff")

out = "public/Rakib-Hasan-Shuvo-CV.pdf"
doc = SimpleDocTemplate(out, pagesize=A4, leftMargin=15*mm, rightMargin=15*mm, topMargin=11*mm, bottomMargin=11*mm)

h1 = ParagraphStyle("h1", fontSize=19, leading=22, textColor=DARK, fontName="Helvetica-Bold", alignment=TA_CENTER)
sub = ParagraphStyle("sub", fontSize=10, leading=13, textColor=ACCENT, fontName="Helvetica-Bold", alignment=TA_CENTER)
contact = ParagraphStyle("contact", fontSize=8, leading=10.5, textColor=GRAY, fontName="Helvetica", alignment=TA_CENTER)
h2 = ParagraphStyle("h2", fontSize=9.5, leading=12, textColor=ACCENT, fontName="Helvetica-Bold", spaceBefore=7, spaceAfter=2.5)
body = ParagraphStyle("body", fontSize=8.1, leading=11, textColor=DARK, fontName="Helvetica", alignment=TA_LEFT)
bold = ParagraphStyle("bold", parent=body, fontName="Helvetica-Bold")
small = ParagraphStyle("small", fontSize=7.7, leading=10.2, textColor=GRAY, fontName="Helvetica")

story = []
story.append(Paragraph("Rakib Hasan Shuvo", h1))
story.append(Paragraph("CSE Student & Aspiring Full-Stack Developer", sub))
story.append(Spacer(1, 3))
story.append(Paragraph(
    "rakibhasanshuvo7171@gmail.com &nbsp;|&nbsp; Savar, Dhaka, Bangladesh &nbsp;|&nbsp; "
    "github.com/rakibhasanshuvo712-hub &nbsp;|&nbsp; linkedin.com/in/rakib-hasan-shuvo-7110ba407",
    contact))
story.append(Spacer(1, 2))
story.append(HRFlowable(width="100%", thickness=1.2, color=ACCENT))

story.append(Paragraph("PROFESSIONAL SUMMARY", h2))
story.append(Paragraph(
    "Computer Science &amp; Engineering student from Bangladesh &amp; Co-Founder / CTO at MavroNex Solutions focused on modern full-stack, AI, SaaS and mobile development. "
    "Builds responsive apps with React, Next.js, TypeScript, Tailwind CSS, Express, Fastify, Python and MongoDB/PostgreSQL. "
    "Shipped 54 public GitHub repositories and 30 Vercel deployments including MavroFlow, WebDoctor, CareSync, Sahayata, "
    "WedPlan, BookNook, and banglacli v4.3.1 on npm (4 stars). Open to internships, freelance work and collaborations.",
    body))

story.append(Paragraph("TECHNICAL SKILLS", h2))
skills = [
    ("<b>Frontend:</b>", "React.js, Next.js, TypeScript, Tailwind CSS, TanStack Query, Framer Motion, Recharts"),
    ("<b>Backend:</b>", "Node.js, Express.js, Fastify, REST APIs, Zod, JWT &amp; RBAC, Better Auth, Google OAuth"),
    ("<b>DB &amp; Payments:</b>", "MongoDB, Mongoose, PostgreSQL (Neon), Drizzle, SQLite, Stripe, SSLCommerz"),
    ("<b>AI &amp; Mobile:</b>", "Google Gemini API, Python, BYOK CLI Agents, Kotlin, Jetpack Compose, WireGuard"),
    ("<b>Tools:</b>", "Git, GitHub, npm, Vite, VS Code, Vercel, Responsive Design"),
]
rows = [[Paragraph(k, bold), Paragraph(v, body)] for k, v in skills]
t = Table(rows, colWidths=[31*mm, 149*mm])
t.setStyle(TableStyle([
    ("BACKGROUND", (0, 0), (-1, -1), LIGHT_BG),
    ("ROUNDEDCORNERS", [4, 4, 4, 4]),
    ("VALIGN", (0, 0), (-1, -1), "TOP"),
    ("LEFTPADDING", (0, 0), (-1, -1), 6),
    ("RIGHTPADDING", (0, 0), (-1, -1), 6),
    ("TOPPADDING", (0, 0), (-1, -1), 3),
    ("BOTTOMPADDING", (0, 0), (-1, -1), 3),
]))
story.append(t)

story.append(Paragraph("SELECTED PROJECTS (54 GitHub repos · 30 Vercel deployments)", h2))
projects = [
    ("MavroNex Solutions — Startup Website (Next.js 15, TypeScript, Tailwind) — LIVE: mavronex-solutions.vercel.app",
     "Official platform for MavroNex Solutions (Co-Founder &amp; CTO), a software engineering, SaaS, AI/ML and digital product startup based in Dhaka, Bangladesh."),
    ("MavroFlow — No-Code AI Automation SaaS (Python, Next.js, Multi-Tenant) — LIVE: mavroflow-frontend.vercel.app",
     "Web-based AI automation and agent builder SaaS with 12 templates, guided builder, natural-language Describe Mode and live Swagger API docs."),
    ("WebDoctor (SiteSastho) — Website Health Checker (Next.js, Neon Postgres, Drizzle) — LIVE: sitesastho.vercel.app",
     "Free website health checker auditing Speed, HTTPS, Mobile, SEO, TTFB &amp; Security Headers with AI-generated Bangla summaries."),
    ("CareSync — Telehealth Booking Platform (Next.js, Express, TS, MongoDB) — LIVE: caresync-frontend-rho.vercel.app",
     "Role-based healthcare ecosystem with AI-guided triage (Gemini), collision-free slots, SSLCommerz payments, JWT RBAC, Google OAuth and PDF invoices."),
    ("banglacli — Trilingual AI Coding Agent (TypeScript, CLI, npm v4.3.1, 4 stars) — LIVE: banglacli-website.vercel.app",
     "Open-source BYOK terminal agent fluent in Bangla, Banglish &amp; English with Build/Plan modes, grep search, image pasting and free Gemini / OpenRouter models."),
    ("WedPlan — Wedding Planning Marketplace (Next.js 16, Express, MongoDB, Stripe) — LIVE: wedplan-frontend-two.vercel.app",
     "Multi-role marketplace with vendor studio, customer dashboard, admin governance, Stripe webhooks, booking conflict prevention and 16 integration tests."),
    ("Sahayata — Community Support Platform (Next.js, Fastify, MongoDB, Zod) — LIVE: frontend-smoky-five-57.vercel.app",
     "Bilingual (EN/BN) direct donation platform with offer/request feeds, two-party pledge confirmation, messaging and moderation dashboard."),
    ("BookNook (BorrowBook) &amp; Wanderlust (Next.js, Better Auth, MongoDB) — LIVE on Vercel",
     "Community library (borrowbook-client.vercel.app) and curated travel experience (wanderlust-frontend-psi.vercel.app) with full-stack auth and responsive UI."),
    ("Aegis VPN — Android VPN Client (Kotlin, Jetpack Compose, Material 3, WireGuard)",
     "Android VPN app with 1-tap encrypted DNS-over-HTTPS mode, live query logs, WireGuard tunnel support and Curve25519 key generation."),
]
for title, desc in projects:
    story.append(Paragraph(f"<b>{title}</b>", body))
    story.append(Paragraph(f"&nbsp;&nbsp;&bull; {desc}", small))
    story.append(Spacer(1, 1.5))

story.append(Paragraph("EDUCATION", h2))
story.append(Paragraph("<b>B.Sc. in Computer Science & Engineering — Ongoing</b>, Bangladesh", body))
story.append(Paragraph("&nbsp;&nbsp;&bull; Coursework & self-learning: Data Structures, DBMS, Networking + full-stack web via docs & building.", small))

story.append(Paragraph("GOALS & STRENGTHS", h2))
story.append(Paragraph(
    "&bull; Goal: become a skilled Full-Stack Developer (deepening Node/Express/MongoDB). "
    "&bull; Fast learner who learns by shipping. "
    "&bull; Clean, responsive UI focus. &bull; Welcomes feedback, communicates clearly.",
    body))
story.append(Spacer(1, 6))
story.append(Paragraph("References & live demos available on GitHub: github.com/rakibhasanshuvo712-hub", contact))

doc.build(story)
print(f"wrote {out}")
