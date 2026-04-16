export interface Skill {
  name: string
  iconName: string
  color: string
}

export interface ExperienceEntry {
  company: string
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
    'Fresh graduate Data Science student from UIT (VNU–HCM). Experienced in web scraping, machine learning, deep learning, and image processing. Fast learner with strong motivation to apply knowledge to real-world problems.',
  email: 'phamdinhanhduy@gmail.com',
  phone: '(+84) 336-626-508',
  github: 'https://github.com/PhamDuy204',
  linkedin: 'https://linkedin.com/in/phamdinhanhduy',
  location: 'Ho Chi Minh City, Vietnam',
}

export const education: Education = {
  school: 'VNUHCM - University of Information Technology (UIT)',
  major: 'Data Science',
  gpa: '8.36/10.0',
  thesis: '9.3/10.0',
  period: 'Sep 2022 – Apr 2026',
  location: 'Ho Chi Minh City, Vietnam',
}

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
  { name: 'Apache Airflow', iconName: 'SiApacheairflow', color: '#017CEE' },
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
      'Vision-based system for matching and tracking vehicles across multiple camera views. Integrates YOLO for detection, OSNet for feature extraction, and FAISS for efficient similarity search. Achieved Rank-1: 97.3%, Rank-5: 98.8%.',
    tech: ['YOLO', 'OSNet', 'FAISS', 'OpenCV', 'PyTorch'],
    githubUrl: 'https://github.com/PhamDuy204/vehicle-reid',
    imageUrl: 'https://opengraph.githubassets.com/1/PhamDuy204/vehicle-reid',
  },
  {
    title: 'Vietnamese Face Recognition',
    description:
      'Face recognition system using the VN-Celeb dataset. Implemented GhostFaceNet with ArcFace loss for robust embeddings and deployed via a Streamlit interface for real-time recognition.',
    tech: ['MTCNN', 'FAISS', 'GhostFaceNet', 'Streamlit'],
    githubUrl: 'https://github.com/PhamDuy204/vietnamese-face-recognition',
    imageUrl: 'https://opengraph.githubassets.com/1/PhamDuy204/vietnamese-face-recognition',
  },
  {
    title: 'STEM Question Answering',
    description:
      'Fine-tuned LLaMA 3.2 Instruct with QLora for STEM multiple-choice QA covering Math, Physics, Chemistry, Biology, and CS. Accuracy improved from 63.4% to 85.42% after fine-tuning.',
    tech: ['LangChain', 'LLaMA 3.2', 'vLLM', 'FastAPI', 'Streamlit'],
    githubUrl: 'https://github.com/PhamDuy204/stem-qa',
    imageUrl: 'https://opengraph.githubassets.com/1/PhamDuy204/stem-qa',
  },
  {
    title: 'Job Recommendation System',
    description:
      'Web platform that recommends job positions based on user resumes. Uses Pytesseract OCR for text extraction and K-means clustering to match jobs to relevant skills.',
    tech: ['Pytesseract', 'K-means', 'Selenium', 'FastAPI', 'ReactJS'],
    githubUrl: 'https://github.com/PhamDuy204/job-recommendation',
    imageUrl: 'https://opengraph.githubassets.com/1/PhamDuy204/job-recommendation',
  },
  {
    title: 'Stock Price Prediction',
    description:
      'ML workflow for forecasting stock prices using hybrid models (LGBM, GRU, Transformer Encoder). Achieved MAE of 4.6 on PNJ stock data.',
    tech: ['LGBM', 'GRU', 'Transformer', 'Time Series'],
    githubUrl: 'https://github.com/PhamDuy204/stock-prediction',
    imageUrl: 'https://opengraph.githubassets.com/1/PhamDuy204/stock-prediction',
  },
  {
    title: 'Violence Detection',
    description:
      'Real-time system that detects violent scenes in surveillance videos. Uses MobileNet for spatial features and LSTM for temporal motion pattern classification.',
    tech: ['PyTorch', 'OpenCV', 'MobileNet', 'LSTM'],
    githubUrl: 'https://github.com/PhamDuy204/violence-detection',
    imageUrl: 'https://opengraph.githubassets.com/1/PhamDuy204/violence-detection',
  },
]
