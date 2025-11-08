
import React from 'react';
import { PlannerIcon, RoadmapIcon, NotesIcon, BrainIcon, SparklesIcon } from '../components/icons/Icons';

const features = [
  {
    icon: <PlannerIcon className="w-8 h-8 text-sky-500" />,
    title: 'Study Planner',
    description: 'Organize your subjects, assignments, and exams. Create balanced study schedules that prevent burnout and maximize learning.',
  },
  {
    icon: <RoadmapIcon className="w-8 h-8 text-purple-500" />,
    title: 'Career Roadmaps',
    description: 'Detailed, expert-curated roadmaps for careers in Web Development, AI/ML, Cyber Security, Data Science, and Core CS.',
  },
  {
    icon: <NotesIcon className="w-8 h-8 text-emerald-500" />,
    title: 'Notes and Resources',
    description: 'A centralized place for all your study materials. Access high-quality notes and resources shared by peers and experts.',
  },
  {
    icon: <SparklesIcon className="w-8 h-8 text-amber-500" />,
    title: 'Daily Motivation',
    description: 'Get a dose of daily inspiration with motivational quotes and success stories to keep you focused and driven.',
  },
  {
    icon: <BrainIcon className="w-8 h-8 text-rose-500" />,
    title: 'Productivity & Mental Health',
    description: 'Actionable tips and techniques to boost your productivity, manage stress, and maintain a healthy work-life balance.',
  },
];

const roadmaps = [
    'Web Development', 'AI/ML', 'Cyber Security', 'Data Science', 'Core CS'
];

const FeaturesPage: React.FC = () => {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold">Features</h1>
        <p className="mt-2 text-lg text-gray-600">Everything you need to succeed in one place.</p>
      </div>

      <section className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <div key={index} className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300">
            <div className="flex items-center gap-4 mb-4">
              <div className="bg-slate-100 p-3 rounded-full">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold">{feature.title}</h3>
            </div>
            <p className="text-gray-600">{feature.description}</p>
          </div>
        ))}
      </section>

      <section className="bg-white p-8 rounded-2xl shadow-sm">
        <h2 className="text-3xl font-bold text-center mb-6">Career Roadmaps</h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-8">
            Navigate your career path with confidence. Our roadmaps provide a clear, step-by-step guide from foundational knowledge to advanced skills.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
            {roadmaps.map(roadmap => (
                <span key={roadmap} className="bg-sky-100 text-sky-700 font-medium px-4 py-2 rounded-full text-sm">
                    {roadmap}
                </span>
            ))}
        </div>
      </section>
    </div>
  );
};

export default FeaturesPage;
