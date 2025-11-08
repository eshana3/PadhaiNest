
import { GoogleGenAI, Type } from "@google/genai";
import { Roadmap, Schedule } from '../types';

// This is a mock service. In a real application, you would initialize the Gemini API client here.
// const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const dummyWebDevRoadmap: Roadmap = {
  title: 'Web Developer Roadmap',
  steps: [
    { title: 'HTML, CSS & JavaScript', description: 'Master the fundamental building blocks of the web.', resources: ['MDN Web Docs', 'freeCodeCamp'] },
    { title: 'Learn a Frontend Framework', description: 'Choose and master a modern framework like React, Vue, or Angular.', resources: ['React Docs', 'Vue.js Guide'] },
    { title: 'Backend Development', description: 'Understand server-side logic with Node.js/Express or Python/Django.', resources: ['Node.js Docs', 'Django Project'] },
    { title: 'Databases', description: 'Learn about SQL (PostgreSQL) and NoSQL (MongoDB) databases.', resources: ['PostgreSQL Tutorial', 'MongoDB University'] },
    { title: 'Deployment & DevOps', description: 'Understand how to deploy and maintain applications using Git, Docker, and a cloud provider like AWS or Vercel.', resources: ['Git Handbook', 'Docker Get Started'] }
  ]
};

const dummyAiMlRoadmap: Roadmap = {
  title: 'AI/ML Engineer Roadmap',
  steps: [
    { title: 'Python & Core Libraries', description: 'Master Python and libraries like NumPy, Pandas, and Matplotlib.', resources: ['Python.org', 'NumPy Documentation'] },
    { title: 'Machine Learning Fundamentals', description: 'Understand concepts like Supervised/Unsupervised Learning, Regression, and Classification.', resources: ['Coursera - Machine Learning (Andrew Ng)', 'Kaggle Learn'] },
    { title: 'Deep Learning', description: 'Dive into Neural Networks using TensorFlow or PyTorch.', resources: ['fast.ai', 'PyTorch Tutorials'] },
    { title: 'Specializations', description: 'Explore areas like Natural Language Processing (NLP) or Computer Vision (CV).', resources: ['Hugging Face', 'OpenCV'] },
    { title: 'Deployment & MLOps', description: 'Learn to deploy models and manage the ML lifecycle.', resources: ['MLOps Zoomcamp', 'AWS SageMaker'] }
  ]
};

export const generateRoadmap = async (career: string): Promise<Roadmap> => {
  console.log(`Generating roadmap for: ${career}`);
  // TODO: Replace with actual Gemini API call
  // Example call structure:
  /*
  const response = await ai.models.generateContent({
    model: "gemini-2.5-pro",
    contents: `Generate a detailed career roadmap for a "${career}". Provide steps with a title, a short description, and a few key resources.`,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          steps: {
            type: Type.ARRAY,
            items: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                description: { type: Type.STRING },
                resources: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ['title', 'description', 'resources']
            }
          }
        },
        required: ['title', 'steps']
      }
    }
  });
  const roadmapData = JSON.parse(response.text);
  return roadmapData;
  */
  
  return new Promise((resolve) => {
    setTimeout(() => {
      if (career.toLowerCase().includes('web')) {
        resolve(dummyWebDevRoadmap);
      } else {
        resolve(dummyAiMlRoadmap);
      }
    }, 1500);
  });
};

export const generateStudySchedule = async (subjects: string[], hours: number): Promise<Schedule> => {
  console.log(`Generating schedule for ${subjects.join(', ')} with ${hours} hours.`);
  // TODO: Replace with actual Gemini API call
  /*
  const prompt = `Create a daily study schedule for a student with ${hours} available study hours. The subjects are: ${subjects.join(', ')}. The schedule should include breaks. Structure it with time slots and tasks.`;
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
    config: {
      // ... JSON schema for Schedule type
    }
  });
  const scheduleData = JSON.parse(response.text);
  return scheduleData;
  */

  return new Promise((resolve) => {
    setTimeout(() => {
      const schedule: Schedule = {
        title: 'Your Personalized Study Schedule',
        entries: [
          { time: '09:00 - 10:30', task: 'Study Session 1', subject: subjects[0] || 'Subject A' },
          { time: '10:30 - 10:45', task: 'Short Break' },
          { time: '10:45 - 12:15', task: 'Study Session 2', subject: subjects[1] || 'Subject B' },
          { time: '12:15 - 13:15', task: 'Lunch Break' },
          { time: '13:15 - 14:45', task: 'Study Session 3', subject: subjects[2] || 'Subject C' },
          { time: '14:45 - 15:00', task: 'Short Break' },
          { time: '15:00 - 16:00', task: 'Review & Planning', subject: 'General' },
        ],
      };
      resolve(schedule);
    }, 1500);
  });
};
