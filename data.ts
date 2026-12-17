import { PortfolioData } from './types';

export const portfolioData: PortfolioData = {
  name: "Tendai (Keith) Nyevedzanai",
  title: "Full-Stack Software Engineer & Data Scientist",
  summary:
    "Software Engineer and Data Scientist specializing in decoupled backend microservices, enterprise SQL warehouses, and production Agentic AI. Currently serving as the sole in-house engineer and data lead for a national manufacturer—delivering 99.09% live revenue forecast accuracy, >40% query latency reductions, and natural-language Gemini MCP executive platforms.",
  yearsOfExperience: "2+ Years Production Engineering & Applied AI",
  skills: {
    programming: [
      "Python (FastAPI, Django)",
      "Java & C# (.NET)",
      "TypeScript & JavaScript",
      "React, Vite & Next.js",
      "SQL / T-SQL"
    ],
    erp: [
      "SAP S/4HANA Private Cloud",
      "SAP HR Workflow Engineering",
      "ERP Data Decoupling",
      "BPMN Process Optimization",
      "Legacy POS-to-SQL ELT"
    ],
    tools: [
      "AWS (Amazon Bedrock)",
      "Google Cloud & Gemini MCP",
      "SQL Server & Google BigQuery",
      "Express.js & Node.js",
      "Docker, Git & CI/CD",
      "Power BI"
    ],
    business: [
      "Time-Series Forecasting (SARIMAX, VAR, XGBoost)",
      "Monte Carlo Simulation",
      "Inventory & Safety-Stock Modeling",
      "Executive Stakeholder Alignment",
      "ROI & KPI Frameworks"
    ]
  },
  experience: [
    {
      id: "ogc",
      role: "Data Scientist & Systems Developer (Contract)",
      company: "O'Grady Coatings (Pty) Ltd",
      location: "Hybrid, South Africa",
      duration: "Nov 2025 – Present",
      isCurrent: true,
      description: [
        "Sole in-house software engineer and data scientist reporting directly to the CEO; own core data infrastructure, decoupled microservices, and internal AI platforms end-to-end.",
        "Architected a production FastAPI forecasting microservice (SARIMAX, VAR, XGBoost, and Monte Carlo simulation) over 2.7M+ SQL Server records across 7,289 SKUs—achieving 99.09% factory revenue accuracy and 94.84% warehouse unit accuracy while preventing a 2,100+ drum stockout.",
        "Engineered a full-stack executive BI platform (React, Vite, Express, FastAPI) powered by Google Gemini tool-calling agents and the Model Context Protocol (MCP), cutting executive data analysis turnaround from days to minutes (>86% faster).",
        "Built and optimized automated Python and T-SQL data-ingestion pipelines decoupled from transactional ERP layers, reducing executive dashboard query latency by over 40%."
      ]
    },
    {
      id: "aos",
      role: "Software Developer (Contract)",
      company: "Art of Scale",
      location: "Cape Town",
      duration: "Apr 2025 – Oct 2025",
      isCurrent: false,
      description: [
        "Developed Python and Java backend automation services to replace manual client processes, accelerating turnaround across financial and operational engagements.",
        "Integrated core backend subsystems with legacy third-party REST APIs while enforcing strict data validation, error handling, and transactional consistency.",
        "Performed cross-system data cleansing, schema mapping, and automated KPI reporting across distributed workflows."
      ]
    },
    {
      id: "cct",
      role: "Systems & Process Analyst (Capstone Lead)",
      company: "City of Cape Town",
      location: "Cape Town",
      duration: "Feb 2025 – Mar 2025",
      description: [
        "Led statistical process mining and bottleneck analysis on municipal SAP HR sick-leave case data.",
        "Redesigned validation rules and case-routing logic, increasing workflow transaction throughput by 40%, eliminating a monthly backlog, and cutting turnaround time from 5 to 3 business days."
      ]
    },
    {
      id: "glammys",
      role: "Frontend & Analytics Developer",
      company: "Glammys Executive Suites",
      location: "Remote / Hybrid, Sandton",
      duration: "Nov 2024 – Jan 2025",
      description: [
        "Engineered responsive operational hospitality dashboards tracking occupancy and revenue, improving frontend load speed and UI responsiveness by ~30%.",
        "Built an AI-driven guest relations engine and secure administrative dashboard for real-time pricing, inventory, and booking management."
      ]
    },
    {
      id: "sozo",
      role: "Software Engineer Intern",
      company: "SOZO Labs",
      location: "Stellenbosch",
      duration: "Jun 2024 – Jul 2024",
      description: [
        "Maintained and debugged C# application logic and backend telemetry for interactive 3D Unity learning simulations, optimizing runtime execution.",
        "Engineered Twitch-integrated interactive social gaming elements in an Agile environment."
      ],
      link: "https://tenke-keith.itch.io/on-edge",
      linkText: "View Game on Itch.io"
    }
  ],
  projects: [
    {
      id: "ai-reader",
      title: "Generative AI Reading & Evaluation Engine",
      description:
        "Full-stack NLP platform integrating AWS Amazon Bedrock foundation models with a Python REST API to generate dynamic reading-comprehension assessments, schema-enforced scoring metrics, and real-time user telemetry (alongside Levenshtein phoneme matching in Django/React).",
      tags: ["AWS Bedrock", "Python REST API", "Django", "React"],
      metrics: ["Schema-Enforced Scoring", "Real-Time Telemetry"],
      image: "/images/ai-reader.jpeg",
      github: "https://github.com/byTkeith"
    },
    {
      id: "biometric",
      title: "Guest Biometric Submission App",
      description:
        "Automated biometric and ID form completion platform for building management. Reduced check-in wait times by 40% and implemented Google API traffic diversion following HTTP portal changes.",
      tags: ["JavaScript", "Google API", "Vercel", "Automation"],
      metrics: ["40% Wait Time Reduction", "Building Mgmt Automation"],
      image: "/images/biometric.jpeg",
      link: "https://tenke-inginuity-guest-registration.vercel.app/"
    },
    {
      id: "ai-accommodation",
      title: "AI Guest Relations Engine",
      description:
        "Refined hospitality web platform for Sandton Exclusive Accommodation featuring an AI guest-reply engine for instant booking inquiries and a secure administrative dashboard.",
      tags: ["AI Engine", "Secure Auth", "Admin Dashboard"],
      metrics: ["Secure Price Management", "Automated Guest Support"],
      image: "/images/accommodation.jpeg",
      link: "https://glammys-website.vercel.app/"
    },
    {
      id: "forecasting-mcp",
      title: "Enterprise Forecasting & Gemini MCP Agent",
      description:
        "Production multi-model forecasting microservice (SARIMAX, VAR, XGBoost, Monte Carlo) paired with a natural-language Google Gemini Model Context Protocol (MCP) agent over a 2.7M+ row SQL Server warehouse.",
      tags: ["FastAPI", "Gemini MCP", "XGBoost / SARIMAX", "T-SQL"],
      metrics: ["99.09% Revenue Accuracy", ">86% Faster Analysis"]
    },
    {
      id: "proj-mgmt-csharp",
      title: "Enterprise Project Management & Payroll Tool",
      description:
        "Custom enterprise management platform built with C#, Next.js, and MySQL to track employees, project resource allocation, and automated salary/payroll workflows.",
      tags: ["C#", "Next.js", "MySQL", "Payroll Automation"],
      metrics: ["Employee Allocation", "Automated Payroll"]
    },
    {
      id: "legacy-elt",
      title: "Legacy POS-to-SQL Server ELT Pipeline",
      description:
        "Automated Python API service that scans legacy flat-file POS exports, validates transactional schemas, and loads clean normalized records into Microsoft SQL Server.",
      tags: ["Python", "SQL Server", "ELT Pipeline", "REST API"],
      metrics: [">40% Lower Query Latency", "Zero ERP Downtime"]
    }
  ],
  certifications: [
    { id: "c1", name: "Building Generative AI Applications using Amazon Bedrock", issuer: "AWS", date: "2025" },
    { id: "c2", name: "SAP S/4HANA Private Cloud Practitioner", issuer: "SAP", date: "2025" },
    { id: "c3", name: "Data Engineering Foundations", issuer: "LinkedIn Learning", date: "2025" },
    { id: "c4", name: "Data Analytics for Business Professionals", issuer: "LinkedIn Learning", date: "2025" }
  ],
  honors: [
    {
      id: "h1",
      title: "99.09% Production Forecast Accuracy",
      description:
        "Delivered 99.09% factory revenue accuracy and prevented a 2,100+ drum peak-season stockout across 7,289 SKUs at O'Grady Coatings.",
      date: "2026"
    },
    {
      id: "h2",
      title: "40% Process Throughput Lift",
      description:
        "Capstone Lead for City of Cape Town SAP HR workflow re-engineering, eliminating monthly backlogs and cutting turnaround from 5 to 3 days.",
      date: "2025"
    },
    {
      id: "h3",
      title: "SHOWCO Education & Google Developers Committee",
      description:
        "Volunteer teaching digital literacy in underserved communities through SHOWCO Education and active contributor on the Google Developers Committee.",
      date: "Community"
    }
  ],
  socials: {
    github: "https://github.com/byTkeith",
    linkedin: "https://www.linkedin.com/in/tendai-nyevedzanai-261007232/",
    email: "keithsolo.sav@gmail.com",
    profileImage: "/images/me.jpeg"
  }
};
