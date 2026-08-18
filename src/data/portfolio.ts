export type Project = {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  technologies: string[];
  contributions: string[];
  features: string[];
  github?: string;
};

export type SkillGroup = {
  name: string;
  icon: 'code' | 'chart' | 'database' | 'tools' | 'concepts';
  skills: {name: string;level: number;}[];
};

export const profile = {
  name: 'Kanishka Mali',
  role: 'Data Analyst | Python Developer',
  heroDescription:
  'Engineering graduate passionate about data analytics, Python, SQL, Excel, and Power BI. I enjoy transforming raw datasets into meaningful insights and building interactive dashboards that help organizations make data-driven decisions.',
  about:
  'I am a motivated and detail-oriented Data Analyst with hands-on experience in Python, SQL, Microsoft Excel, Power BI, and data visualization. I enjoy solving real-world business problems by cleaning, analyzing, and presenting data in a meaningful way. Through internships and academic projects, I have developed strong analytical, problem-solving, and reporting skills. I am continuously learning new technologies and always strive to deliver accurate, impactful, and business-focused solutions.',
  objective:
  'Recent Engineering graduate skilled in Python, SQL, Excel, Power BI, and data analysis. Seeking an entry-level Data Analyst role to apply analytical skills, create data-driven insights, and contribute to business decision-making.',
  email: 'kanishkamali874@gmail.com',
  phone: '+91 9022258570',
  location: 'Nashik / Pune, Maharashtra, India',
  github: 'https://github.com/kanishkamali',
  linkedin: 'https://www.linkedin.com/in/kanishka-mali',
  photo: "/Professional_photo.jpg",

  resume: "Kanishka_Mali_Resume_.pdf"
};

export const navLinks = [
{ label: 'Home', href: '#home' },
{ label: 'About', href: '#about' },
{ label: 'Experience', href: '#experience' },
{ label: 'Education', href: '#education' },
{ label: 'Projects', href: '#projects' },
{ label: 'Skills', href: '#skills' },
{ label: 'Certifications', href: '#certifications' },
{ label: 'Contact', href: '#contact' }];


export const experience = [
{
  role: 'AutomationEdge ITPA Intern',
  company: 'AutomationEdge',
  period: 'May 2026 – July 2026',
  points: [
  'Processed and validated CSV and Excel datasets using Python automation.',
  'Performed data extraction, transformation, and validation to improve data accuracy.',
  'Automated repetitive data-related tasks, reducing manual effort.',
  'Debugged automation workflows and handled exceptions to ensure reliable execution.']

},
{
  role: 'Web Development Intern',
  company: 'Sunanda Infotech, Nashik',
  period: 'Jan 2025 – Mar 2025',
  points: [
  'Worked with MySQL database to store and retrieve application data.',
  'Created CRUD operations and validated data before database insertion.',
  'Collaborated on backend integration and application testing.']

},
{
  role: 'TNSIF Training Program',
  company: 'Training & Skill Development',
  period: 'Jun 2025 – Sept 2025',
  points: [
  'Learned Python programming, SQL, Core Java, Object-Oriented Programming, and Data Structures.',
  'Developed mini projects using Python and applied debugging and version control using Git.']

}];


export const education = [
{
  school: 'Jaywantrao Sawant College of Engineering, Pune',
  degree: 'Bachelor of Engineering (Electronics and Telecommunication)',
  period: 'Sept 2023 – June 2026',
  score: 'CGPA: 7.1 / 10'
},
{
  school: 'K.K. Wagh Polytechnic, Nashik',
  degree: 'Diploma in Computer Technology',
  period: 'Dec 2020 – Aug 2023',
  score: 'Percentage: 80.40%'
}];

export const projects: Project[] = [
  {
    id: 'ai-sales-data-analyst',
    title: 'AI Sales Data Analyst',
    category: 'Data Analytics | Generative AI',
    image: '/Doc1_page-0001.jpg',

    description:
      'Built an end-to-end AI-powered Sales Data Analyst project using Python, Pandas, Power BI, Streamlit, and Google Gemini AI. The project transforms raw sales data into interactive dashboards and allows users to ask business questions and receive AI-powered analytical insights.',

    technologies: [
      'Python',
      'Pandas',
      'SQL',
      'Power BI',
      'Streamlit',
      'Google Gemini AI',
      'Plotly',
      'Data Cleaning',
      'Data Visualization'
    ],

    contributions: [
      'Cleaned and transformed the Superstore sales dataset using Python and Pandas.',
      'Created an interactive Power BI dashboard with KPIs, sales, profit, customer and regional analysis.',
      'Developed a Streamlit web application for interactive data analysis.',
      'Integrated Google Gemini AI for natural-language business questions and insights.',
      'Built analytical logic for sales, profit, customer, product and regional analysis.',
      'Designed visual reports to support data-driven business decisions.'
    ],

    features: [
      'Interactive Power BI sales dashboard',
      'AI-powered business question answering',
      'Sales and profit analysis',
      'Customer and product analysis',
      'Regional and category analysis',
      'Interactive charts using Plotly',
      'Python-based data analysis engine'
    ],

    github: 'https://github.com/kanishkamali/AI-Sales-Data-Analyst'
  },

  {
  id: 'customer-behavior-analysis',
  title: 'Customer Behavior Analysis',
  category: 'Data Analytics',
  image: '/Doc2_page-0001.jpg',

  description:
    'Built an end-to-end customer behavior analysis project using SQL, Python, and Power BI. The project analyzes customer purchasing patterns, sales performance, customer segments, and key business metrics to generate meaningful insights and support data-driven decision-making.',

  technologies: [
    'SQL',
    'Python',
    'Pandas',
    'NumPy',
    'Power BI',
    'Data Cleaning',
    'Data Analysis',
    'Data Visualization',
    'DAX'
  ],

  contributions: [
    'Cleaned and prepared customer and transaction data for analysis.',
    'Used SQL queries to extract, filter, aggregate, and analyze customer data.',
    'Performed exploratory data analysis using Python and Pandas.',
    'Analyzed customer purchasing behavior and identified important trends.',
    'Created interactive Power BI dashboards to visualize key business metrics.',
    'Generated insights to understand customer segments and business performance.'
  ],

  features: [
    'Customer behavior analysis',
    'Sales and revenue analysis',
    'Customer segmentation',
    'SQL-based data analysis',
    'Python exploratory data analysis',
    'Interactive Power BI dashboard',
    'Business insights and visualizations'
  ],

  github: 'https://github.com/KanishkaMali/Customer-Behavior-Analysis-Using-SQL-Python-Power-BI'
},
  {
    id: 'sales-dashboard',
    title: 'Customer Sales Insights Dashboard',
    category: 'Data Analytics',
    image: '/project_2_page-0001.jpg',

    description:
      'Developed a complete data analytics solution in Microsoft Excel by performing data cleaning, processing, analysis, and interactive dashboard creation. The project transformed raw sales data into meaningful business insights using Excel advanced analytical features. It enabled stakeholders to monitor key performance indicators (KPIs), identify sales trends, evaluate regional performance, and support data-driven decision-making.',

    technologies: [
      'Microsoft Excel',
      'Pivot Tables',
      'Pivot Charts',
      'Power Query',
      'Excel Formulas & Functions',
      'IF / SUMIFS / COUNTIFS',
      'XLOOKUP / VLOOKUP',
      'INDEX-MATCH',
      'Conditional Formatting',
      'Data Validation',
      'Slicers & Timelines',
      'Charts & Graphs',
      'Dashboard Design',
      'Data Analysis',
      'Data Cleaning & Processing'
    ],

    contributions: [
      'Cleaned and prepared raw datasets by removing duplicates, handling missing values, and standardizing data.',
      'Processed and transformed data using Excel formulas and functions.',
      'Created Pivot Tables and Pivot Charts to summarize and analyze large datasets.',
      'Designed an interactive dashboard with slicers and filters for dynamic reporting.',
      'Analyzed sales performance, profit, customer segments, and regional trends.',
      'Generated actionable insights and business recommendations.',
      'Ensured data accuracy through structured formatting, validation, and quality checks.'
    ],

    features: [
      'KPI monitoring for orders, sales and profit',
      'Slicers and timelines for dynamic filtering',
      'Regional and demographic performance breakdowns',
      'Annual report view with month-over-month trends'
    ]
  },

  {
    id: 'ai-virtual-mouse',
    title: 'AI Virtual Mouse',
    category: 'Computer Vision',
    image: '/0ac45f8a-f978-40cc-bb75-594a6bbd8b49.jpg',

    description:
      'Built a computer vision application that lets users control the mouse pointer with hand gestures captured through a webcam. Hand landmarks are detected in real time and mapped to cursor movement, clicks, and scrolling, achieving approximately 95% gesture recognition accuracy.',

    technologies: [
      'Python',
      'OpenCV',
      'MediaPipe',
      'NumPy',
      'PyAutoGUI'
    ],

    contributions: [
      'Implemented real-time hand landmark detection using MediaPipe.',
      'Mapped fingertip coordinates to screen space for smooth cursor movement.',
      'Designed gesture logic for click, drag, and scroll actions.',
      'Tuned smoothing and thresholds to reach ~95% recognition accuracy.'
    ],

    features: [
      'Real-time hand tracking via webcam',
      'Gesture based click, drag and scroll',
      'Motion smoothing for stable cursor control',
      '~95% gesture recognition accuracy'
    ],

    github: 'https://github.com/kanishkamali/AI-Virtual-Mouse'
  }
];


export const skillGroups: SkillGroup[] = [
{
  name: 'Programming',
  icon: 'code',
  skills: [
  { name: 'Python', level: 90 },
  { name: 'SQL', level: 85 },
  { name: 'Java', level: 70 }]

},
{
  name: 'Data Analytics',
  icon: 'chart',
  skills: [
  { name: 'Microsoft Excel', level: 92 },
  { name: 'Google Sheets', level: 88 },
  { name: 'Power BI', level: 80 },
  { name: 'Pandas', level: 85 },
  { name: 'NumPy', level: 82 },
  { name: 'Matplotlib', level: 78 }]

},
{
  name: 'Database',
  icon: 'database',
  skills: [{ name: 'MySQL', level: 82 }]
},
{
  name: 'Tools',
  icon: 'tools',
  skills: [
  { name: 'Jupyter Notebook', level: 88 },
  { name: 'Git', level: 78 },
  { name: 'GitHub', level: 80 },
  { name: 'VS Code', level: 90 }]

},
{
  name: 'Concepts',
  icon: 'concepts',
  skills: [
  { name: 'Data Cleaning', level: 90 },
  { name: 'Data Analysis', level: 88 },
  { name: 'Dashboard Creation', level: 86 },
  { name: 'Exploratory Data Analysis (EDA)', level: 84 },
  { name: 'Data Visualization', level: 86 },
  { name: 'Data Validation', level: 82 },
  { name: 'Reporting', level: 85 }]

}];


export const certifications: {
  title: string;
  issuer: string;
  icon: 'sparkles' | 'bot' | 'cloud';
  description: string;
}[] = [
{
  title: 'GenAI Powered Data Analytics Job Simulation',
  issuer: 'Job Simulation',
  icon: 'sparkles',
  description:
  'Applied generative AI tooling to real analytics workflows — data exploration, insight generation, and stakeholder reporting.'
},
{
  title: 'Automation Testing for Python',
  issuer: 'Skillsoft',
  icon: 'bot',
  description:
  'Automated test design and execution in Python, covering test frameworks, assertions, and reliable script debugging.'
},
{
  title: 'Introduction to Large Language Models',
  issuer: 'Google Cloud',
  icon: 'cloud',
  description:
  'Fundamentals of large language models, prompt design, and practical use cases across data and business workflows.'
}];


export const marqueeSkills = [
'Python',
'SQL',
'Power BI',
'Microsoft Excel',
'Pandas',
'NumPy',
'Matplotlib',
'MySQL',
'Google Sheets',
'Jupyter Notebook',
'Git',
'VS Code'];