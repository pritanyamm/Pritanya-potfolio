/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import churnRadarImg from "./assets/images/churnradar_analytics_visual_1796302006887.jpg";
import noPerchXRImg from "./assets/images/noperchxr_vision_iot_1796302007795.jpg";
import smartEatImg from "./assets/images/smarteat_nutrition_ai_1796302006904.jpg";

import {
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
  Project,
  SkillCategory,
} from "./types";

export const PROFILE = {
  name: "PRITANYA M M",
  displayName: "Pritanya M M",
  headline: "Turning Data Into Intelligence, Building Ideas Into Impact.",
  primaryRole: "AI & DATA SCIENCE DEVELOPER",
  specialties: "Machine Learning | Data Analytics | Full-Stack Development",
  heroSummary:
    "AI & Data Science enthusiast passionate about building intelligent solutions through Machine Learning, Data Analytics and Full-Stack Development. I enjoy exploring data, solving real-world problems and transforming innovative ideas into practical applications.",
  aboutParagraphs: [
    "I am a final-year Artificial Intelligence and Machine Learning engineering graduate with a strong interest in Data Science, Artificial Intelligence and Software Development. My experience includes developing machine learning applications, analysing data, building interactive dashboards and contributing to full-stack agricultural technology platforms.",
    "I enjoy experimenting with new technologies, understanding complex problems and developing practical solutions. I am continuously learning and looking for opportunities to contribute to meaningful technology-driven projects.",
  ],
  email: "pritanyamm@gmail.com",
  phone: "+91 9945366606",
  phoneHref: "tel:+919945366606",
  linkedinDisplay: "www.linkedin.com/in/pritanya-mm",
  linkedinUrl: "https://www.linkedin.com/in/pritanya-mm",
  githubDisplay: "github.com/pritanyamm",
  githubUrl: "https://github.com/pritanyamm",
  avatarUrl: "/assets/aistudio/WhatsApp_Image_2026-12-03_at_23.46.04_9827e0a7.jpeg",
};

export const FOCUS_AREAS = [
  {
    title: "Machine Learning & AI",
    detail:
      "Designing predictive models, computer vision pipelines, and recommendation workflows grounded in real-world problem statements.",
  },
  {
    title: "Data Analytics & BI",
    detail:
      "Exploring structured datasets with Python and SQL, and translating analytical findings into clear Power BI and Tableau visuals.",
  },
  {
    title: "Full-Stack Engineering",
    detail:
      "Building responsive React interfaces, Node.js and Express APIs, and PostgreSQL data models backed by Prisma ORM.",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    description: "Core application, scripting, and query languages.",
    items: ["Python", "SQL", "Node.js", "React.js"],
  },
  {
    id: "analytics",
    title: "Data Analytics",
    description: "Exploratory analysis, reporting, and business intelligence.",
    items: [
      "Data Analysis",
      "Data Visualization",
      "Microsoft Excel",
      "Power BI",
      "Tableau",
      "EDA",
    ],
  },
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Intelligent modelling across structured, text, and visual data.",
    items: [
      "Machine Learning",
      "Deep Learning",
      "Natural Language Processing (NLP)",
      "Computer Vision",
    ],
  },
  {
    id: "libraries",
    title: "Libraries & Frameworks",
    description: "Scientific computing, modelling, and statistical plotting.",
    items: ["Scikit-learn", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
  },
  {
    id: "tools",
    title: "Tools",
    description: "Version control and AI-assisted development workflows.",
    items: ["Git", "GitHub", "Claude", "ChatGPT", "GitHub Copilot"],
  },
  {
    id: "databases",
    title: "Databases",
    description: "Relational storage and type-safe schema management.",
    items: ["PostgreSQL", "Prisma ORM"],
  },
];

export const FEATURED_PROJECTS: Project[] = [
  {
    id: "noperchxr",
    shortTitle: "NoPerchXR",
    title: "NoPerchXR – AI-Powered Pigeon Detection & Deterrence System",
    subtitle: "Featured Innovation · AI, Computer Vision, IoT & AR/VR",
    domainTag: "AI · Computer Vision · IoT · AR/VR",
    compactFeatured: true,
    recognition: {
      badgeText: "₹2.5 Lakh Funded Project under NewGen IEDC",
      subBadgeText: "NewGen IEDC Funded",
      headline: "₹2.5 Lakh Funded Project under NewGen IEDC",
      description:
        "Received ₹2.5 lakh funding under the NewGen Innovation and Entrepreneurship Development Centre (IEDC) initiative.",
    },
    image: noPerchXRImg,
    overview:
      "Developed an intelligent pigeon detection and deterrence system integrating Artificial Intelligence, Computer Vision, IoT and AR/VR technologies to monitor pigeon activity and enable automated deterrence.",
    contributions: [
      "Implemented pigeon detection using YOLOv8 and MobileNet.",
      "Incorporated LSTM and K-Means for predictive hotspot analysis.",
      "Integrated ESP32-based IoT controls with ultrasonic, LED/strobe and motor-based deterrence mechanisms.",
    ],
    tech: [
      "Python",
      "YOLOv8",
      "MobileNet",
      "LSTM",
      "K-Means",
      "ESP32",
    ],
    accentVariant: "vision-iot",
  },
  {
    id: "churnradar",
    shortTitle: "ChurnRadar",
    title: "ChurnRadar – Customer Churn Prediction and Revenue Rescue Analytics",
    subtitle: "Flagship Analytics Project · Data Science & Business Intelligence",
    domainTag: "Data Science · Machine Learning · Business Analytics",
    highlightNote: "Flagship Data Science Project",
    image: churnRadarImg,
    overview:
      "ChurnRadar is a data-driven customer analytics solution designed to identify customers who are likely to discontinue a service and help businesses make informed customer-retention decisions. The project combines data analysis, SQL, machine learning and business intelligence to transform customer data into actionable retention insights.",
    problemStatement:
      "Customer attrition can lead to revenue loss. Businesses need a way to understand customer behaviour, identify churn patterns and prioritise customers who require retention interventions.",
    objective:
      "Transform raw customer records into predictive churn risk assessments, revenue-at-risk prioritisation, and an interactive Power BI dashboard for retention decision-making.",
    solutionDeveloped:
      "Combined Python and SQL exploratory data analysis with Scikit-learn churn prediction, revenue-impact retention prioritisation, an interactive Power BI dashboard, and AI-assisted analytical reporting.",
    technicalImplementation: [
      {
        title: "1. Data Analysis and Exploration",
        points: [
          "Used Python and Pandas to analyse customer behaviour and explore patterns in the dataset.",
          "Performed exploratory data analysis to understand churn-related trends and identify potential contributing factors.",
          "Used SQL to support data querying and analytical workflows.",
        ],
      },
      {
        title: "2. Machine Learning",
        points: [
          "Developed a customer churn prediction workflow using Scikit-learn.",
          "Analysed customer characteristics to identify high-risk customers.",
          "Used predictive insights to support customer-retention decisions.",
        ],
      },
      {
        title: "3. Business Intelligence and Power BI",
        points: [
          "Designed and developed an interactive Power BI dashboard.",
          "Presented customer churn trends and important analytical findings.",
          "Created insights around revenue at risk and customer retention priorities.",
        ],
      },
      {
        title: "4. Revenue Rescue Analytics",
        points: [
          "Developed a data-driven retention framework.",
          "Considered revenue impact and intervention cost when prioritising retention strategies.",
          "Explored AI-powered reporting workflows to summarise analytical findings and communicate business insights.",
        ],
      },
    ],
    myContribution:
      "Built the end-to-end analytical workflow spanning SQL querying, Python/Pandas EDA, Scikit-learn churn prediction modelling, Power BI dashboarding, and revenue-rescue retention prioritisation.",
    workflowSteps: [
      "Customer Data",
      "Data Cleaning & EDA",
      "SQL Analysis",
      "ML Churn Prediction",
      "High-Risk Customer Identification",
      "Power BI Dashboard",
      "Retention Insights",
    ],
    keyFeatures: [
      "Customer churn analysis and behavioural trend exploration",
      "High-risk customer identification with Scikit-learn",
      "Customer behaviour insights supported by SQL querying",
      "Revenue-at-risk analysis and retention strategy prioritisation",
      "Interactive Power BI dashboard for executive visibility",
      "AI-assisted analytical reporting to summarise findings",
    ],
    contributions: [
      "Python, Pandas & SQL exploratory churn pattern analysis",
      "Scikit-learn predictive churn modelling for high-risk identification",
      "Interactive Power BI dashboard highlighting revenue at risk",
      "Retention prioritisation balancing revenue impact & intervention cost",
    ],
    tech: [
      "Python",
      "SQL",
      "Pandas",
      "Scikit-learn",
      "Machine Learning",
      "Power BI",
      "Data Analytics",
      "EDA",
    ],
    githubUrl: "https://github.com/pritanyamm",
    accentVariant: "analytics",
  },
  {
    id: "smart-eat-ai",
    shortTitle: "Smart Eat AI",
    title: "Smart Eat AI – Personalised AI Nutrition Recommendation System",
    subtitle: "Machine Learning Recommender · Data Processing & Similarity Search",
    domainTag: "Machine Learning · Recommender Systems",
    image: smartEatImg,
    overview:
      "Smart Eat AI is a Python-based recommendation system designed to suggest suitable food options based on user dietary needs and preferences. The project applies Machine Learning and data preprocessing techniques to develop personalised food recommendations.",
    problemStatement:
      "Choosing suitable meals based on dietary requirements and preferences can be challenging. This project explores how machine learning recommendation techniques can simplify personalised food selection.",
    objective:
      "Deliver relevant meal suggestions aligned with individual dietary profiles through structured feature encoding and nearest-neighbour similarity search.",
    solutionDeveloped:
      "Built a Python recommendation pipeline using Pandas, NumPy, and Scikit-learn implementing K-Nearest Neighbours (k=40) with the ball_tree algorithm over encoded food attributes.",
    technicalImplementation: [
      {
        title: "1. Data Processing",
        points: [
          "Used Pandas for data handling and preprocessing.",
          "Prepared food-related features for recommendation.",
          "Applied feature encoding to represent categorical information in a suitable format.",
        ],
      },
      {
        title: "2. Recommendation Engine",
        points: [
          "Implemented a K-Nearest Neighbours recommendation model.",
          "Used Scikit-learn to build the recommendation workflow.",
          "Applied KNN with k=40 and the ball_tree algorithm for neighbour search.",
          "Used feature-based similarity to identify suitable food recommendations.",
        ],
      },
      {
        title: "3. Personalised Recommendations",
        points: [
          "Designed the system to recommend food options based on dietary needs and preferences.",
          "Focused on preprocessing and feature representation to improve recommendation quality.",
        ],
      },
    ],
    myContribution:
      "Designed and implemented the Pandas data preprocessing, categorical feature encoding pipeline, and Scikit-learn K-Nearest Neighbours (k=40, ball_tree) recommendation workflow.",
    workflowSteps: [
      "Dietary Needs & Preferences",
      "Pandas Preprocessing",
      "Feature Encoding",
      "KNN (k=40, ball_tree)",
      "Personalised Meal Recommendations",
    ],
    keyFeatures: [
      "Personalised food recommendations aligned with user profiles",
      "Dietary preference-based selection and filtering",
      "Structured data preprocessing and categorical feature encoding",
      "KNN-based recommendation engine (k=40, ball_tree neighbour search)",
    ],
    contributions: [
      "Pandas food dataset cleaning and categorical feature encoding",
      "Scikit-learn K-Nearest Neighbours (k=40, ball_tree) model",
      "Dietary preference-based similarity matching workflow",
    ],
    tech: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "K-Nearest Neighbours",
      "Ball Tree",
      "Machine Learning",
    ],
    accentVariant: "nutrition",
  },
];

export const EXPERIENCE_ENTRIES: ExperienceEntry[] = [
  {
    organization: "Arhitha Agrobot Pvt. Ltd.",
    role: "Full Stack and App Development Intern",
    period: "January 2025 – Present",
    productName: "KrishiVeda – Agricultural Technology Platform",
    description:
      "Contributed to the engineering of KrishiVeda, a full-stack agricultural technology application involving mobile frontend development, backend services, API integration and database management.",
    aboutApplication: [
      "KrishiVeda is a digital agricultural platform designed to bring multiple farming-related services together. It supports agricultural workflows through a mobile application, backend services and database-driven features.",
      "The platform focuses on connecting farmers with relevant agricultural services and simplifying activities such as labour hiring, agricultural trading, production calculations and farm-related operations.",
    ],
    techStack: [
      "React Native",
      "Expo",
      "TypeScript",
      "React.js",
      "Node.js",
      "Express.js",
      "PostgreSQL",
      "Prisma ORM",
      "REST APIs",
      "Git",
    ],
    responsibilityGroups: [
      {
        id: "mobile-app",
        title: "1. Mobile Application Development",
        points: [
          "Contributed to the development of the KrishiVeda mobile application using React Native and Expo.",
          "Worked with TypeScript to develop and maintain application components.",
          "Contributed to integrating frontend screens with backend APIs.",
          "Worked on application navigation and authentication flows.",
        ],
      },
      {
        id: "backend-api",
        title: "2. Backend Engineering & API Integration",
        points: [
          "Worked on backend development and server-side functionality using Node.js and Express.js.",
          "Contributed to REST API development and frontend-backend integration across application services.",
        ],
      },
      {
        id: "database",
        title: "3. Database Design & Management",
        points: [
          "Worked with PostgreSQL and Prisma ORM for database modelling and application data management.",
          "Collaborated on database-driven workflows supporting agricultural operations.",
        ],
      },
      {
        id: "modules",
        title: "4. Agricultural Platform Workflows",
        points: [
          "Contributed to agricultural platform modules including Labour Hiring, Trading, Production Calculator and Analytics Dashboard.",
          "Supported workflows designed to simplify farm-related operations and agricultural service access.",
        ],
      },
    ],
    responsibilities: [
      "Contributed to the KrishiVeda mobile application using React Native, Expo and TypeScript, including navigation, authentication flows and API screen integration.",
      "Worked on backend services and REST APIs using Node.js and Express.js.",
      "Worked with PostgreSQL and Prisma ORM for database modelling and database-driven agricultural workflows.",
      "Contributed to core agricultural modules including Labour Hiring, Trading, Production Calculator and Analytics Dashboard.",
    ],
    category: "internship",
  },
];

export const LEADERSHIP_ENTRIES: ExperienceEntry[] = [
  {
    organization: "JNNACM Student Chapter",
    role: "Member – Event Team",
    period: "December 2024 – December 2025",
    description:
      "Active member of the chapter event team supporting student technical initiatives.",
    responsibilities: [
      "Participated in planning and organising workshops, hackathons and competitions.",
      "Collaborated with team members to develop engaging event ideas.",
      "Contributed to student participation and event management activities.",
    ],
    category: "leadership",
  },
];

export const EDUCATION_ENTRIES: EducationEntry[] = [
  {
    institution: "Jawaharlal Nehru New College of Engineering",
    degree: "Bachelor of Engineering – Artificial Intelligence and Machine Learning",
    period: "2022–2026",
    scoreLabel: "CGPA",
    scoreValue: "8.99",
  },
  {
    institution: "Malnad PU College",
    degree: "Pre-University Course",
    period: "2019–2021",
    scoreLabel: "Percentage",
    scoreValue: "94.6%",
  },
  {
    institution: "Jnanadeepa Senior Secondary School",
    degree: "CBSE – 10th Standard",
    period: "2019",
    scoreLabel: "Percentage",
    scoreValue: "87.6%",
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    title: "Data Visualization",
    issuer: "TATA Forage",
  },
  {
    title: "Introduction to Python",
    issuer: "Infosys Springboard",
  },
  {
    title: "Programming in C",
    issuer: "Infosys Springboard",
  },
  {
    title: "Networking Foundations",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Data Structures in C",
    issuer: "Great Learning",
  },
];
