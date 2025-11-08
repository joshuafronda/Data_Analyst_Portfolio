
import type { NavLink, QuickFact, SkillCategory, Project, ExperienceItem, Stat } from './types';
import { ChartBarIcon, BriefcaseIcon, CalculatorIcon, CodeBracketIcon, CircleStackIcon, CpuChipIcon, PresentationChartLineIcon, MagnifyingGlassChartIcon, CommandLineIcon, BuildingOfficeIcon } from './components/icons/Icons';

export const YOUR_NAME = "Alex Doe";

export const NAV_LINKS: NavLink[] = [
  { href: '#about', label: 'About' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#experience', label: 'Experience' },
  { href: '#contact', label: 'Contact' },
];

export const QUICK_FACTS: QuickFact[] = [
  { icon: ChartBarIcon, text: '5+ Years Experience' },
  { icon: BriefcaseIcon, text: '10+ Data Projects Completed' },
  { icon: CalculatorIcon, text: 'Expert in SQL, Power BI, Python' },
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Technical Skills',
    skills: [
      { name: 'SQL', icon: CircleStackIcon },
      { name: 'Python', icon: CodeBracketIcon },
      { name: 'Power BI', icon: PresentationChartLineIcon },
      { name: 'Excel', icon: CalculatorIcon },
      { name: 'Tableau', icon: ChartBarIcon },
      { name: 'R', icon: CommandLineIcon },
    ],
  },
  {
    title: 'Business Skills',
    skills: [
      { name: 'Forecasting', icon: MagnifyingGlassChartIcon },
      { name: 'KPI Analysis', icon: ChartBarIcon },
      { name: 'Data Visualization', icon: PresentationChartLineIcon },
      { name: 'Reporting', icon: BriefcaseIcon },
      { name: 'BI Strategy', icon: CpuChipIcon },
      { name: 'Stakeholder Mngmt', icon: BuildingOfficeIcon },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    image: 'https://picsum.photos/seed/project1/400/300',
    title: 'Customer Churn Prediction',
    description: 'Reduced churn by 15% using logistic regression and Power BI dashboards for real-time monitoring.',
    tags: ['Power BI', 'Python', 'SQL', 'Business Insights'],
    link: '#',
  },
  {
    image: 'https://picsum.photos/seed/project2/400/300',
    title: 'Sales Performance Dashboard',
    description: 'Developed an interactive Tableau dashboard to track KPIs, leading to a 10% increase in sales efficiency.',
    tags: ['Tableau', 'SQL', 'KPIs'],
    link: '#',
  },
  {
    image: 'https://picsum.photos/seed/project3/400/300',
    title: 'Inventory Optimization Model',
    description: 'Created a Python-based model to forecast demand, reducing excess inventory costs by 20%.',
    tags: ['Python', 'Forecasting', 'Excel'],
    link: '#',
  },
    {
    image: 'https://picsum.photos/seed/project4/400/300',
    title: 'Marketing Campaign Analysis',
    description: 'Analyzed campaign ROI using SQL and Python, providing insights that improved ad spend allocation.',
    tags: ['SQL', 'Python', 'Marketing Analytics'],
    link: '#',
  },
  {
    image: 'https://picsum.photos/seed/project5/400/300',
    title: 'ETL Pipeline Automation',
    description: 'Built and automated data pipelines which reduced manual data processing time by 80%.',
    tags: ['ETL', 'Python', 'SQL'],
    link: '#',
  },
  {
    image: 'https://picsum.photos/seed/project6/400/300',
    title: 'A/B Testing Framework',
    description: 'Designed and implemented a statistical framework for A/B testing, improving feature launch decisions.',
    tags: ['Statistics', 'R', 'Business Insights'],
    link: '#',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Senior Data Analyst',
    company: 'Tech Solutions Inc.',
    date: '2021 - Present',
    description: [
      'Lead analyst on the business intelligence team, developing key dashboards for executive leadership.',
      'Mentor junior analysts and oversee data quality initiatives.',
      'Automated reporting processes, saving 20+ hours per week.',
    ],
    logo: CpuChipIcon,
  },
  {
    role: 'Data Analyst',
    company: 'Innovate Corp.',
    date: '2019 - 2021',
    description: [
      'Translated business requirements into technical specifications for data models.',
      'Performed complex SQL queries to extract and aggregate data from multiple sources.',
      'Created visualizations that uncovered key business trends.',
    ],
    logo: BuildingOfficeIcon,
  },
  {
    role: 'Junior Business Analyst',
    company: 'Data Insights Co.',
    date: '2017 - 2019',
    description: [
      'Assisted in data cleaning and preparation for analysis.',
      'Generated ad-hoc reports for the sales and marketing departments.',
      'Gained proficiency in Power BI, SQL, and Excel.',
    ],
    logo: MagnifyingGlassChartIcon,
  },
];

export const STATS: Stat[] = [
    { icon: BriefcaseIcon, value: 100, label: 'Reports Built', suffix: '+' },
    { icon: ChartBarIcon, value: 25, label: 'Efficiency Increase', suffix: '%' },
    { icon: CircleStackIcon, value: 50, label: 'TB of Data Processed', suffix: '+' },
    { icon: CpuChipIcon, value: 15, label: 'Models Deployed', suffix: '+' },
];
