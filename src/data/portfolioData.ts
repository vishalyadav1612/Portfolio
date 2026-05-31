export interface Project {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  category: 'GenAI' | 'ML' | 'DataAnalytics';
  keyFeatures: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  responsibilities: string[];
}

export interface Education {
  degree: string;
  institution: string;
  university: string;
  period: string;
  details?: string;
}

export interface SkillCategory {
  categoryName: string;
  skills: { name: string; level: number }[]; // level: 1-100
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  link?: string;
}

export interface PortfolioData {
  personalInfo: {
    name: string;
    title: string;
    location: string;
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    summary: string;
  };
  education: Education[];
  skillsData: SkillCategory[];
  experience: Experience[];
  projects: Project[];
  certifications: Certification[];
  languages: string[];
  interests: string[];
}

export const portfolioData: PortfolioData = {
  personalInfo: {
    name: "Vishal Yadav",
    title: "AI Engineer | Data Analyst | Machine Learning Enthusiast",
    location: "Mumbai, Maharashtra, India",
    email: "vishaldec108@gmail.com",
    phone: "+91-9967957380",
    github: "https://github.com/vishaldec108",
    linkedin: "https://linkedin.com/in/vishaldec108", // Custom placeholders
    summary: "I am a Computer Science (Honours) student specializing in Artificial Intelligence and Machine Learning with hands-on experience in AI, Machine Learning, Data Science, and Generative AI applications. I am passionate about building intelligent systems, solving real-world problems through data, and leveraging emerging technologies to create impactful solutions."
  },
  education: [
    {
      degree: "Bachelor of Computer Science (Honours) – Artificial Intelligence & Machine Learning",
      institution: "Nagindas Khandwala College",
      university: "Mumbai University",
      period: "2023 – 2026",
      details: "Specializing in advanced AI architectures, mathematical models for machine learning, data structures, algorithm optimization, and exploratory data analysis."
    }
  ],
  skillsData: [
    {
      categoryName: "Programming Languages",
      skills: [
        { name: "Python", level: 92 },
        { name: "SQL", level: 88 },
        { name: "C", level: 75 },
        { name: "HTML", level: 80 }
      ]
    },
    {
      categoryName: "AI & Generative AI",
      skills: [
        { name: "LangChain", level: 90 },
        { name: "Google Gemini", level: 93 },
        { name: "ChromaDB", level: 85 },
        { name: "RAG (Retrieval-Augmented Generation)", level: 88 },
        { name: "Prompt Engineering", level: 95 }
      ]
    },
    {
      categoryName: "Data Analysis",
      skills: [
        { name: "Data Cleaning", level: 90 },
        { name: "Data Wrangling", level: 87 },
        { name: "Exploratory Data Analysis (EDA)", level: 92 },
        { name: "Feature Engineering", level: 85 },
        { name: "Statistical Analysis", level: 80 },
        { name: "Model Evaluation", level: 88 }
      ]
    },
    {
      categoryName: "Data Visualization",
      skills: [
        { name: "Power BI", level: 85 },
        { name: "Excel", level: 80 },
        { name: "Matplotlib", level: 88 },
        { name: "Seaborn", level: 88 }
      ]
    },
    {
      categoryName: "Libraries & Databases",
      skills: [
        { name: "NumPy", level: 90 },
        { name: "Pandas", level: 92 },
        { name: "Scikit-learn", level: 88 },
        { name: "MySQL", level: 88 },
        { name: "PostgreSQL", level: 82 },
        { name: "MongoDB", level: 80 }
      ]
    },
    {
      categoryName: "Developer Tools",
      skills: [
        { name: "Git", level: 85 },
        { name: "GitHub", level: 90 },
        { name: "VS Code", level: 92 },
        { name: "Jupyter Notebook", level: 95 },
        { name: "Docker", level: 70 },
        { name: "n8n", level: 75 },
        { name: "Streamlit", level: 90 }
      ]
    }
  ],
  experience: [
    {
      role: "Artificial Intelligence Intern",
      company: "Codec Technologies Pvt. Ltd.",
      period: "Nov 2025 – Jan 2026",
      responsibilities: [
        "Built and evaluated machine learning models on real-world datasets.",
        "Performed data cleaning, exploratory data analysis (EDA), and data visualization.",
        "Used Python, Pandas, and Scikit-learn for predictive analytics and modeling."
      ]
    },
    {
      role: "Google AI & ML Virtual Internship (AICTE)",
      company: "Google Virtual Internship Program",
      period: "Jan 2025 – Mar 2025",
      responsibilities: [
        "Worked on high-volume datasets containing over 10,000+ records to discover patterns and insights.",
        "Applied advanced feature engineering techniques to maximize predictive performance.",
        "Improved model accuracy through hyperparameter tuning and optimization.",
        "Evaluated and compared performance of Random Forest, Support Vector Machines (SVM), and Logistic Regression models."
      ]
    }
  ],
  projects: [
    {
      title: "AI-Powered Text-to-SQL Query System",
      description: "Built a Generative AI application that converts natural language questions into executable SQL queries, enabling non-technical business users to extract data insights seamlessly.",
      techStack: ["Python", "Google Gemini", "LangChain", "MySQL", "ChromaDB", "Streamlit"],
      category: "GenAI",
      githubUrl: "https://github.com/vishaldec108/text-to-sql",
      demoUrl: "#", // placeholder or self-reference
      keyFeatures: [
        "Implemented Retrieval-Augmented Generation (RAG) using ChromaDB to retrieve database schema mappings and sample values.",
        "Integrated Google Gemini models via LangChain to construct complex, syntactically correct SQL queries from English statements.",
        "Ensured safe read-only SQL execution and presented dynamic query results in tabular format via a Streamlit interface."
      ]
    },
    {
      title: "AI Restaurant Name & Menu Generator",
      description: "Developed a Generative AI system that creates original, highly customized restaurant brand names and themed menus based on selected cuisines, target aesthetics, and locations.",
      techStack: ["Python", "Google Gemini", "LangChain", "Streamlit"],
      category: "GenAI",
      githubUrl: "https://github.com/vishaldec108/restaurant-generator",
      demoUrl: "#",
      keyFeatures: [
        "Constructed custom prompt chains and structured parsing using LangChain to generate cohesive, structured output.",
        "Utilized Google Gemini API for high-quality, creative cuisine concepts and recipe menu lists.",
        "Designed interactive user inputs for selecting cuisine styles (e.g., Italian, Indian Fusion) and price range."
      ]
    }
  ],
  certifications: [
    {
      name: "Supervised Machine Learning: Regression and Classification",
      issuer: "DeepLearning.AI & Stanford University",
      date: "2024",
      link: "https://www.coursera.org/"
    },
    {
      name: "Generative AI with Large Language Models",
      issuer: "Coursera & DeepLearning.AI",
      date: "2024",
      link: "https://www.coursera.org/"
    },
    {
      name: "TensorFlow & Deep Learning",
      issuer: "Coursera / Stanford",
      date: "2024"
    },
    {
      name: "Generative AI & ChatGPT",
      issuer: "Coursera",
      date: "2024"
    },
    {
      name: "Robotic Process Automation (RPA)",
      issuer: "UiPath / College Academy",
      date: "2024"
    },
    {
      name: "Python Skills Certification",
      issuer: "HackerRank",
      date: "2023",
      link: "https://www.hackerrank.com/certificates/"
    }
  ],
  languages: ["English", "Hindi"],
  interests: [
    "Artificial Intelligence",
    "Data Analytics",
    "Data Visualization",
    "Business Intelligence",
    "Generative AI Applications",
    "Open Source Contributions",
    "Competitive Programming"
  ]
};
