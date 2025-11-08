
import React, { useState } from 'react';
import { Roadmap, Schedule } from '../types';
import { generateRoadmap, generateStudySchedule } from '../services/geminiService';
import { LoaderIcon } from '../components/icons/Icons';

const ToolsPage: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">AI-Powered Tools</h1>
        <p className="mt-2 text-lg text-gray-600">Your smart assistant for academic and career planning.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        <div className="space-y-8">
          <RoadmapGenerator />
          <ChatbotPlaceholder />
        </div>
        <StudyScheduleGenerator />
      </div>
    </div>
  );
};


const RoadmapGenerator: React.FC = () => {
  const [career, setCareer] = useState<string>('Web Developer');
  const [roadmap, setRoadmap] = useState<Roadmap | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!career) {
      setError('Please enter a career goal.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setRoadmap(null);
    try {
      const result = await generateRoadmap(career);
      setRoadmap(result);
    } catch (e) {
      setError('Failed to generate roadmap. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <ToolCard title="AI Roadmap Generator">
      <p className="text-gray-600 mb-4">Enter your desired career, and our AI will generate a step-by-step learning path for you.</p>
      <div className="flex flex-col sm:flex-row gap-2">
        <input
          type="text"
          value={career}
          onChange={(e) => setCareer(e.target.value)}
          placeholder="e.g., AI Engineer"
          className="flex-grow p-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
        />
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="bg-sky-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-sky-600 disabled:bg-sky-300 flex items-center justify-center"
        >
          {isLoading ? <><LoaderIcon className="w-5 h-5 mr-2" /> Generating...</> : 'Generate Roadmap'}
        </button>
      </div>
      {error && <p className="text-red-500 mt-2">{error}</p>}
      
      {roadmap && (
        <div className="mt-6 space-y-4">
          <h3 className="text-2xl font-bold">{roadmap.title}</h3>
          {roadmap.steps.map((step, index) => (
            <div key={index} className="p-4 bg-slate-50 rounded-lg border border-slate-200">
              <h4 className="font-semibold text-lg">{index + 1}. {step.title}</h4>
              <p className="text-gray-600 text-sm mt-1">{step.description}</p>
              <div className="mt-2">
                <p className="text-sm font-medium">Resources: {step.resources.join(', ')}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </ToolCard>
  );
};

const StudyScheduleGenerator: React.FC = () => {
  const [subjects, setSubjects] = useState<string>('Math, Science, History');
  const [hours, setHours] = useState<number>(5);
  const [schedule, setSchedule] = useState<Schedule | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  const handleGenerate = async () => {
    setIsLoading(true);
    setSchedule(null);
    const subjectList = subjects.split(',').map(s => s.trim()).filter(Boolean);
    const result = await generateStudySchedule(subjectList, hours);
    setSchedule(result);
    setIsLoading(false);
  };
  
  return (
    <ToolCard title="Study Schedule Generator">
      <p className="text-gray-600 mb-4">List your subjects and daily study hours to get a personalized schedule.</p>
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Subjects (comma-separated)</label>
          <input
            type="text"
            value={subjects}
            onChange={e => setSubjects(e.target.value)}
            className="w-full mt-1 p-2 border border-gray-300 rounded-lg"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Daily Study Hours</label>
          <input
            type="number"
            value={hours}
            onChange={e => setHours(Number(e.target.value))}
            className="w-full mt-1 p-2 border border-gray-300 rounded-lg"
          />
        </div>
        <button
          onClick={handleGenerate}
          disabled={isLoading}
          className="w-full bg-purple-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-purple-600 disabled:bg-purple-300 flex items-center justify-center"
        >
          {isLoading ? <><LoaderIcon className="w-5 h-5 mr-2" /> Generating...</> : 'Generate Schedule'}
        </button>
      </div>

      {schedule && (
        <div className="mt-6">
          <h3 className="text-2xl font-bold mb-4">{schedule.title}</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50">
                <tr>
                  <th className="p-2 border-b">Time</th>
                  <th className="p-2 border-b">Task</th>
                  <th className="p-2 border-b">Subject</th>
                </tr>
              </thead>
              <tbody>
                {schedule.entries.map((entry, index) => (
                  <tr key={index} className="border-b">
                    <td className="p-2 font-medium">{entry.time}</td>
                    <td className="p-2">{entry.task}</td>
                    <td className="p-2">
                        <span className={`px-2 py-1 text-xs font-semibold rounded-full ${entry.subject ? 'bg-emerald-100 text-emerald-800' : 'bg-gray-100 text-gray-800'}`}>{entry.subject || 'N/A'}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </ToolCard>
  );
};

const ChatbotPlaceholder: React.FC = () => {
    return (
        <ToolCard title="Doubt-Solving Chatbot">
            <div className="flex flex-col h-64 bg-slate-50 rounded-lg p-4">
                <div className="flex-grow space-y-2 text-sm">
                    <div className="bg-sky-100 text-sky-800 p-2 rounded-lg self-start max-w-xs">
                        Hello! How can I help you with your studies today?
                    </div>
                </div>
                <div className="mt-4 flex gap-2">
                    <input type="text" placeholder="Ask a question..." className="flex-grow p-2 border rounded-lg" disabled/>
                    <button className="bg-gray-300 text-white font-semibold px-4 py-2 rounded-lg cursor-not-allowed">Send</button>
                </div>
                <p className="text-xs text-center text-gray-400 mt-2">Chatbot coming soon!</p>
            </div>
        </ToolCard>
    );
}

const ToolCard: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm">
    <h2 className="text-2xl font-bold mb-4">{title}</h2>
    {children}
  </div>
);


export default ToolsPage;
