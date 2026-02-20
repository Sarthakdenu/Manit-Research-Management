require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const Blog = require('../models/Blog');

const seed = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  console.log('Connected to MongoDB');

  await User.deleteMany({});
  await Blog.deleteMany({});

  const password = await bcrypt.hash('password123', 12);

  const professors = await User.insertMany([
    {
      name: 'Dr. Rajesh Kumar',
      email: 'rajesh.kumar@manit.ac.in',
      password,
      role: 'professor',
      department: 'Computer Science & Engineering',
      designation: 'Associate Professor',
      bio: 'Specialized in Artificial Intelligence and Machine Learning. Published 40+ papers in reputed journals.',
      researchAreas: ['Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision']
    },
    {
      name: 'Dr. Priya Sharma',
      email: 'priya.sharma@manit.ac.in',
      password,
      role: 'professor',
      department: 'Electronics & Communication',
      designation: 'Professor',
      bio: 'Expert in VLSI Design and Embedded Systems with 15 years of research experience.',
      researchAreas: ['VLSI', 'Embedded Systems', 'Signal Processing', 'IoT']
    },
    {
      name: 'Dr. Amit Singh',
      email: 'amit.singh@manit.ac.in',
      password,
      role: 'professor',
      department: 'Mechanical Engineering',
      designation: 'Assistant Professor',
      bio: 'Research interests in Robotics, Automation and Advanced Manufacturing.',
      researchAreas: ['Robotics', 'Automation', 'CAD/CAM', 'Nanotechnology']
    }
  ]);

  const students = await User.insertMany([
    {
      name: 'Aakash Verma',
      email: 'aakash.verma@manit.ac.in',
      password,
      role: 'student',
      department: 'Computer Science & Engineering'
    },
    {
      name: 'Sneha Patel',
      email: 'sneha.patel@manit.ac.in',
      password,
      role: 'student',
      department: 'Electronics & Communication'
    }
  ]);

  await Blog.insertMany([
    {
      title: 'Introduction to Transformer Architecture in NLP',
      content: 'Transformer models have revolutionized Natural Language Processing. The attention mechanism allows models to focus on relevant parts of input sequences, enabling remarkable performance on tasks like translation, summarization, and question answering...',
      author: professors[0]._id,
      tags: ['nlp', 'transformers', 'deep learning', 'ai']
    },
    {
      title: 'Getting Started with Research as an Undergraduate',
      content: 'Starting research as an undergraduate can be intimidating, but it is one of the most rewarding experiences. Here are some tips to get started: Find a professor whose work aligns with your interests, read recent papers in the domain, and don\'t be afraid to ask questions...',
      author: students[0]._id,
      tags: ['research', 'undergraduate', 'tips', 'academics']
    }
  ]);

  console.log('✅ Seed data inserted successfully!');
  console.log('\nTest Credentials:');
  console.log('Professor: rajesh.kumar@manit.ac.in / password123');
  console.log('Student: aakash.verma@manit.ac.in / password123');
  process.exit(0);
};

seed().catch(err => { console.error(err); process.exit(1); });
