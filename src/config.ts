export const config = {
    developer: {
        name: "Suleiman",
        fullName: "Suleiman Matouq",
        title: "Computer Science Student | Software Developer | Full-Stack & AI Automation",
        description: "Computer Science student focused on software development, full-stack applications, and AI-powered automation. I enjoy building reliable, user-focused solutions that connect modern web technologies, backend systems, and real-world problem solving."
    },
    social: {
        github: "suliemanmatouq",
        email: "suliemanmatouq@gmail.com",
        location: "Guelph, Canada"
    },
    about: {
        title: "About Me",
        description: "I'm Suleiman Matouq, a Bachelor of Computer Science student at the University of Guelph with a 3.9/4.0 GPA. My main interests are software development, full-stack applications, backend systems, automation, and AI-assisted workflows. Through co-op experiences in software development, IT services, quality assurance, and innovation technology, I've built a strong foundation in writing reliable code, testing applications, improving user workflows, and solving real-world technical problems."
    },
experiences: [
  {
    position: "Innovation & Technology Enablement, FASTtech Co-op",
    company: "Chartwell Retirement Residences",
    period: "May 2026 - August 2026",
    location: "Mississauga, Canada",

    description:
      "Supported development and validation of resident-facing digital workflows using AI-assisted prototyping, API testing, functional testing, and technical debugging.",

    responsibilities: [
      "Reduced feature iteration time by 25% using AI-assisted tools to prototype and validate resident-facing workflows",
      "Managed functional and regression test cases in Jira, tracking defects across web kiosk and mobile releases",
      "Validated REST APIs with Postman to identify data inconsistencies across resident and admin workflows",
      "Used Chrome DevTools to reproduce UI defects and capture technical evidence for developer triage"
    ],

    technologies: [
      "Jira",
      "Postman",
      "REST APIs",
      "Chrome DevTools",
      "Functional Testing",
      "Regression Testing",
      "AI-Assisted Development"
    ]
  },

  {
    position: "Software Quality Assurance Analyst Co-op",
    company: "Sonova",
    period: "September 2025 - December 2025",
    location: "Kitchener, Canada",

    description:
      "Performed software quality assurance testing across iOS and Android applications and BLE-connected hearing devices, focusing on reproducible defect reporting, regression testing, and release validation.",

    responsibilities: [
      "Reduced developer debugging time by 75% through standardized defect reporting in Jira with logs and recordings",
      "Executed regression tests across iOS and Android for BLE pairing, onboarding, device controls, and connectivity",
      "Captured device and application logs, screenshots, and recordings to isolate failures and accelerate defect triage",
      "Validated firmware and application state transitions across reconnects and program changes, then verified fixes"
    ],

    technologies: [
      "Jira",
      "iOS",
      "Android",
      "BLE",
      "Regression Testing",
      "Defect Tracking",
      "Application Logs",
      "Firmware Testing"
    ]
  },

  {
    position: "Software Developer & IT Services Co-op",
    company: "Chartwell Retirement Residences",
    period: "May 2025 - August 2025",
    location: "Mississauga, Canada",

    description:
      "Developed automation solutions using Python, APIs, and Azure OpenAI while supporting enterprise IT operations and Windows device deployment.",

    responsibilities: [
      "Automated 4+ email categories using Python, REST APIs, and Azure OpenAI, reducing processing time by 50%",
      "Used Azure OpenAI and ChatGPT to classify and route invoices, statements, spam, and out-of-office emails",
      "Reduced shipping-form entry time by 90% using Python and APIs to populate records and flag inconsistent data",
      "Provisioned and reimaged Windows laptops, deployed software, and resolved hardware and IT service tickets"
    ],

    technologies: [
      "Python",
      "REST APIs",
      "Azure OpenAI",
      "ChatGPT",
      "Automation",
      "Windows",
      "IT Support",
      "Data Validation"
    ]
  }
],
    projects: [
  {
    id: 1,
    title: "CodeSync",
    category: "Full Stack / Real-Time Systems",
    technologies:
      "TypeScript, Next.js, WebSockets, Redis, PostgreSQL, Docker, AWS",
    image: "/images/codesync.png",
    description:
      "Built a collaborative code editor supporting 50+ concurrent users with sub-200 ms synchronization. Implemented real-time communication using WebSockets, Redis-managed sessions and message distribution, and a CRDT-based conflict-resolution engine for simultaneous edits. Containerized the application with Docker and deployed services to AWS with automated testing through GitHub Actions."
  },

  {
    id: 2,
    title: "Secure Multi-User Data Platform",
    category: "Backend / Cloud",
    technologies:
      "Spring Boot, Node.js, MySQL, MongoDB, Docker, AWS",
    image: "/images/secure-multi-user-data-platform.png",
    description:
      "Developed a secure multi-user backend platform with Spring Boot and Node.js, reducing environment setup and deployment time by 40% through Docker and automated AWS deployments. Built REST APIs with CRUD operations, search, filtering, pagination, validation, structured error handling, and token-based authentication with access controls."
  },

  {
    id: 3,
    title: "AssetTrack",
    category: "Full Stack",
    technologies:
      "React, Node.js, MySQL, JavaScript, HTML, CSS",
    image: "/images/assettrack.png",
    description:
      "Developed a full-stack asset management system that reduced record lookup time by 40% by centralizing assets, assignments, inventory, users, and locations. Built responsive dashboards with React, search and inventory filters, Node.js and MySQL backend services, CRUD operations, and user authentication with access controls."
  }
],

    contact: {
        email: "suliemanmatouq@gmail.com",
        github: "https://github.com/suliemanmatouq",
        linkedin: "https://www.linkedin.com/in/suleimanmatouq/",
        twitter: "",
        facebook: "",
        instagram: ""
    },
    skills: {
        develop: {
            title: "SOFTWARE DEVELOPMENT",
            description: "Building reliable applications, automation tools, and backend systems",
            details: "Focused on software development, backend engineering, full-stack applications, automation, and API-driven workflows. Experienced with Java, Python, JavaScript, TypeScript, SQL, Spring Boot, Node.js, React, Docker, AWS, and Azure.",
            tools: ["Java", "Python", "JavaScript", "TypeScript", "SQL", "C", "Golang", "Spring Boot", "Node.js", "REST APIs", "Docker", "AWS", "Azure"]
        },
        design: {
            title: "FULL-STACK & QA",
            description: "Creating user-focused web experiences and testing reliable software",
            details: "Experienced with responsive frontend development, API integration, testing workflows, debugging, documentation, and quality assurance. Comfortable working across frontend, backend, cloud tools, databases, and software testing processes.",
            tools: ["React", "Next.js", "Tailwind CSS", "HTML", "CSS", "MongoDB", "MySQL", "Git", "GitHub", "Jira", "Postman", "Figma", "Power BI"]
        }
    }
};


