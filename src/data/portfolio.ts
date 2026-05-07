export interface Skill {
  name: string
  iconName: string
  color: string
}

export interface ExperienceEntry {
  company: string
  companyLogo?: string
  role: string
  period: string
  bullets: string[]
}

export interface Project {
  title: string
  description: string
  tech: string[]
  githubUrl: string
  imageUrl: string
}

export interface Education {
  school: string
  major: string
  gpa: string
  thesis: string
  period: string
  location: string
}

export const personal = {
  name: 'Pham Dinh Anh Duy',
  displayName: 'Duy',
  title: 'Fresher AI Engineer',
  summary:
    "I'm a fresh graduate Data Science student from the University of Information Technology (VNU–HCM), with a focus on creating and occasionally designing exceptional digital experiences with AI, machine learning, and data engineering.",
  detailedBio:
    "I'm a passionate, self-proclaimed AI engineer who specializes in full-stack machine learning development. I am very enthusiastic about bringing the technical and visual aspects of digital products to life.\n\nI began my journey as a Data Science student in 2022, and since then, I'm continuously to grow and evolve as a developer, taking on new challenges and learning the latest technologies along the way. Now, after graduating from my academic journey, I'm building cutting-edge applications with PyTorch, FastAPI, LangChain and much more.\n\nI am always open to freelance or remote work, so feel free to reach out and say hello! I promise I don't bite 😄",
  email: 'phamdinhanhduy@gmail.com',
  phone: '(+84) 336-626-508',
  github: 'https://github.com/PhamDuy204',
  github2: 'https://github.com/PDuy2k4',
  linkedin: 'https://linkedin.com/in/phamdinhanhduy',
  location: 'District 12, Ho Chi Minh City',
  dob: '18 Oct 2004',
  availability: 'Available for new projects',
}

export const education: Education = {
  school: 'VNUHCM - University of Information Technology (UIT)',
  major: 'Data Science',
  gpa: '8.36/10.0',
  thesis: '9.3/10.0',
  period: 'Sep 2022 – Apr 2026',
  location: 'Ho Chi Minh City, Vietnam',
}

export const aboutBullets = [
  'B.Sc. in Data Science',
  'Avid learner',
  'Aspiring AI Engineer',
  'Full time problem solver',
]

export const skills: Skill[] = [
  { name: 'Python', iconName: 'SiPython', color: '#3776AB' },
  { name: 'PyTorch', iconName: 'SiPytorch', color: '#EE4C2C' },
  { name: 'HuggingFace', iconName: 'SiHuggingface', color: '#FFD21E' },
  { name: 'FastAPI', iconName: 'SiFastapi', color: '#009688' },
  { name: 'Docker', iconName: 'SiDocker', color: '#2496ED' },
  { name: 'PostgreSQL', iconName: 'SiPostgresql', color: '#4169E1' },
  { name: 'Git', iconName: 'SiGit', color: '#F05032' },
  { name: 'OpenCV', iconName: 'SiOpencv', color: '#5C3EE8' },
  { name: 'Scikit-learn', iconName: 'SiScikitlearn', color: '#F7931E' },
  { name: 'LangChain', iconName: 'SiLangchain', color: '#1C3C3C' },
  { name: 'Selenium', iconName: 'SiSelenium', color: '#43B02A' },
  { name: 'Airflow', iconName: 'SiApacheairflow', color: '#017CEE' },
  { name: 'Pandas', iconName: 'SiPandas', color: '#150458' },
  { name: 'Streamlit', iconName: 'SiStreamlit', color: '#FF4B4B' },
  { name: 'Linux', iconName: 'SiLinux', color: '#FCC624' },
  { name: 'MLflow', iconName: 'SiMlflow', color: '#0194E2' },
]

export const experience: ExperienceEntry[] = [
  {
    company: 'Atalink',
    role: 'Data Engineer Intern',
    period: 'Dec 2025 – Mar 2026',
    bullets: [
      'Developed and maintained data pipelines for enterprise clients (TKT Plastic, Fonterra) using PostgreSQL',
      'Designed automated data crawling workflows using Scrapy and Apache Airflow, deployed via Docker Compose',
      'Built ELT pipelines for multi-environment data ingestion (QC, UAT, Production)',
      'Optimized data processing workflows and supported scalable data infrastructure',
    ],
  },
  {
    company: 'Hololab',
    role: 'AI Engineer Intern',
    period: 'Feb 2025 – Apr 2025',
    bullets: [
      'Researched and developed core modules for a Virtual Try-On (VTO) system',
      'Improved segmentation module using MobileNet depthwise convolutions for real-time body part segmentation',
      'Followed enterprise practices: Jira sprint planning, GitLab branching, merge requests, and code reviews',
    ],
  },
]

export const projects: Project[] = [
  {
    title: 'Vehicle Re-Identification',
    description:
      'A vision-based system for matching and tracking the same vehicle across multiple camera views. The pipeline integrates YOLO for vehicle detection, OSNet for feature extraction and embedding, and FAISS for efficient similarity search to re-identify vehicles in large-scale datasets. Achieved Rank-1: 97.3%, Rank-5: 98.8%, Rank-10: 99.3%.',
    tech: ['YOLO', 'OSNet', 'FAISS', 'OpenCV', 'PyTorch'],
    githubUrl: 'https://github.com/PhamDuy204/vehicle-reid',
    imageUrl: '/projects/vehicle-reid.jpg',
  },
  {
    title: 'Vietnamese Face Recognition',
    description:
      'Developed a Vietnamese face recognition system from scratch using the VN-Celeb dataset. Implemented a lightweight GhostFaceNet architecture and trained it with ArcFace loss for robust feature embedding. The system was optimized for efficient similarity search and deployed via a Streamlit interface for real-time recognition.',
    tech: ['MTCNN', 'FAISS', 'GhostFaceNet', 'Streamlit'],
    githubUrl: 'https://github.com/PhamDuy204/vietnamese-face-recognition',
    imageUrl: '/projects/face-recognition.jpg',
  },
  {
    title: 'STEM Question Answering',
    description:
      'Fine-tuned LLaMA 3.2 Instruct model with QLora for STEM multiple-choice question answering covering Mathematics, Physics, Chemistry, Biology, Computer Science. Model accuracy improved from 63.4% before fine-tuning to 85.42% on the test set after fine-tuning.',
    tech: ['LangChain', 'LLaMA 3.2', 'vLLM', 'FastAPI', 'Streamlit'],
    githubUrl: 'https://github.com/PhamDuy204/stem-qa',
    imageUrl: '/projects/stem-qa.jpg',
  },
  {
    title: 'Job Recommendation System',
    description:
      'A web platform that recommends job positions based on users\' resumes. The system extracts information via Pytesseract OCR, processes text to identify key skills, and clusters similar job listings using K-means to suggest relevant opportunities.',
    tech: ['Pytesseract', 'K-means', 'Selenium', 'FastAPI', 'ReactJS'],
    githubUrl: 'https://github.com/PhamDuy204/job-recommendation',
    imageUrl: '/projects/job-recommendation.jpg',
  },
  {
    title: 'Stock Price Prediction',
    description:
      'A machine learning workflow for analyzing and forecasting stock prices. The process includes data preprocessing, feature extraction, and training hybrid models (LGBM, GRU, Transformer Encoder) to predict stock movements, achieving an MAE of 4.6 on PNJ stock data.',
    tech: ['LGBM', 'GRU', 'Transformer', 'Time Series'],
    githubUrl: 'https://github.com/PhamDuy204/stock-prediction',
    imageUrl: '/projects/stock-prediction.jpg',
  },
  {
    title: 'Violence Detection',
    description:
      'A real-time system that detects violent scenes in surveillance or online videos. The pipeline extracts frames, processes them with MobileNet for spatial features, and uses an LSTM to model temporal motion patterns for violence classification.',
    tech: ['PyTorch', 'OpenCV', 'MobileNet', 'LSTM'],
    githubUrl: 'https://github.com/PhamDuy204/violence-detection',
    imageUrl: '/projects/violence-detection.png',
  },
]
