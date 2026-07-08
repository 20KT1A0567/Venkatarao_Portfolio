import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import rateLimit from 'express-rate-limit';
import { z } from 'zod';

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/portfolio';

app.use(cors());
app.use(express.json());

// --- Rate Limiting ---
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // Limit each IP to 5 requests per windowMs
  message: { error: "Too many requests from this IP, please try again later." }
});

// --- MongoDB Schemas ---
const ProjectSchema = new mongoose.Schema({
  title: String,
  description: String,
  image: String,
  tags: [String],
  demoUrl: String,
  githubUrl: String
});

const SkillSchema = new mongoose.Schema({
  name: String,
  level: Number,
  category: String
});

const ExperienceSchema = new mongoose.Schema({
  role: String,
  company: String,
  period: String,
  description: String,
  skills: [String]
});

const Project = mongoose.model('Project', ProjectSchema);
const Skill = mongoose.model('Skill', SkillSchema);
const Experience = mongoose.model('Experience', ExperienceSchema);

// --- Fallback Data ---
const fallbackProjects = [
  { 
    id: 1, 
    title: "Anusha Bazaar — Backend System", 
    description: "Developed 30+ REST APIs for an e-commerce platform using layered architecture. Integrated Razorpay for payments, Firebase for push notifications, and AWS EventBridge for automated jobs. Built order management, coupon, and wallet modules.", 
    image: "/projects/project1.png", 
    tags: ["Java", "Spring Boot", "MySQL", "AWS RDS", "Razorpay"], 
    demoUrl: "#", 
    githubUrl: "#" 
  },
  { 
    id: 2, 
    title: "Anusha Bazaar — Admin Panel", 
    description: "Built a comprehensive React.js admin dashboard with 10+ modules including products, categories, orders, and business reports. Implemented RBAC, JWT login, and reusable Material UI components.", 
    image: "/projects/project2.png", 
    tags: ["React.js", "Material UI", "JWT", "REST APIs"], 
    demoUrl: "#", 
    githubUrl: "#" 
  },
  { 
    id: 3, 
    title: "Anusha Bazaar — Customer Web App", 
    description: "Built the complete customer-facing web app with multi-step checkout, coupon preview, wallet usage, and Razorpay integration. Delivered fully responsive design for mobile, tablet, and desktop.", 
    image: "/projects/project3.png", 
    tags: ["React.js", "Tailwind CSS", "Razorpay", "Firebase"], 
    demoUrl: "#", 
    githubUrl: "#" 
  },
  { 
    id: 4, 
    title: "Anusha Bazaar — Cloud & DevOps", 
    description: "Containerized Spring Boot services with Docker and deployed to AWS ECS. Managed AWS EC2, RDS with automated backups, S3 for media, and configured API Gateway with IAM least-privilege policies.", 
    image: "/projects/project4.png", 
    tags: ["AWS ECS", "Docker", "AWS S3", "API Gateway"], 
    demoUrl: "#", 
    githubUrl: "#" 
  }
];

const fallbackSkills = [
  { name: "React.js", level: 95, category: "frontend" },
  { name: "JavaScript", level: 90, category: "frontend" },
  { name: "Tailwind CSS", level: 90, category: "frontend" },
  { name: "Material UI", level: 85, category: "frontend" },
  { name: "Java", level: 95, category: "backend" },
  { name: "Spring Boot", level: 95, category: "backend" },
  { name: "REST APIs", level: 95, category: "backend" },
  { name: "Hibernate/JPA", level: 90, category: "backend" },
  { name: "MySQL / AWS RDS", level: 90, category: "backend" },
  { name: "AWS (EC2, S3, ECS)", level: 85, category: "tools" },
  { name: "Docker", level: 85, category: "tools" },
  { name: "Razorpay Integration", level: 90, category: "tools" },
  { name: "Git/GitHub", level: 95, category: "tools" }
];

const fallbackExperience = [
  { 
    id: 1, 
    role: "Full Stack Developer", 
    company: "Anusha Bazaar Technologies", 
    period: "Jan 2026 - Present", 
    description: "Working on a production-level e-commerce platform. Developed backend REST APIs, admin panel screens, and customer-facing web features. Built scalable modules using Java Spring Boot, JPA, and integrated Razorpay. Handled AWS cloud deployment using Docker, ECS, and EC2.", 
    skills: ["Java", "Spring Boot", "React.js", "AWS", "Docker", "Razorpay"] 
  },
  { 
    id: 2, 
    role: "Full Stack Java Developer Intern", 
    company: "ExcelR Solutions", 
    period: "Oct 2024 - Jan 2025", 
    description: "Gained hands-on experience in Java Full Stack development. Built foundational skills in Spring Boot, React, and database design which paved the way for production-level development.", 
    skills: ["Java", "Spring Boot", "React", "MySQL"] 
  }
];

let isDbConnected = false;

// Connect to MongoDB
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('Connected to MongoDB');
    isDbConnected = true;
  })
  .catch(err => {
    console.warn('MongoDB connection failed. Using fallback in-memory data.', err.message);
  });

// --- Auth & JWT Middleware ---
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET || 'super_secret_admin_key_2026';

app.post('/api/auth/login', (req, res) => {
  const { username, password } = req.body;
  // Hardcoded for demo/portfolio purposes. In production, use DB + bcrypt.
  if (username === 'admin' && password === 'admin123') {
    const token = jwt.sign({ role: 'admin' }, JWT_SECRET, { expiresIn: '1d' });
    return res.json({ token });
  }
  return res.status(401).json({ message: 'Invalid credentials' });
});

const verifyToken = (req, res, next) => {
  const token = req.headers['authorization'];
  if (!token) return res.status(403).json({ message: 'No token provided' });
  
  jwt.verify(token.split(' ')[1], JWT_SECRET, (err, decoded) => {
    if (err) return res.status(401).json({ message: 'Unauthorized' });
    req.user = decoded;
    next();
  });
};

// --- API Routes ---
app.get('/api/projects', async (req, res) => {
  if (isDbConnected) {
    try {
      const projects = await Project.find();
      return res.json(projects.length > 0 ? projects : fallbackProjects);
    } catch (e) {
      return res.json(fallbackProjects);
    }
  }
  res.json(fallbackProjects);
});

app.get('/api/skills', async (req, res) => {
  if (isDbConnected) {
    try {
      const skills = await Skill.find();
      return res.json(skills.length > 0 ? skills : fallbackSkills);
    } catch (e) {
      return res.json(fallbackSkills);
    }
  }
  res.json(fallbackSkills);
});

app.get('/api/experience', async (req, res) => {
  if (isDbConnected) {
    try {
      const exps = await Experience.find();
      return res.json(exps.length > 0 ? exps : fallbackExperience);
    } catch (e) {
      return res.json(fallbackExperience);
    }
  }
  res.json(fallbackExperience);
});

// Zod Schema for Contact Validation
const ContactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email format"),
  message: z.string().min(10, "Message must be at least 10 characters")
});

app.post('/api/contact', contactLimiter, (req, res) => {
  try {
    const validatedData = ContactSchema.parse(req.body);
    console.log(`[Secure Contact Form] Message from ${validatedData.name} (${validatedData.email}): ${validatedData.message}`);
    return res.status(201).json({ message: "Message sent successfully" });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// Protected route to fetch contact messages
app.get('/api/contacts', verifyToken, async (req, res) => {
  if (isDbConnected) {
    try {
      const messages = await Contact.find().sort({ createdAt: -1 });
      return res.json(messages);
    } catch (err) {
      return res.status(500).json({ error: 'Failed to fetch messages' });
    }
  } else {
    // Return empty array for fallback
    return res.json([]);
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
