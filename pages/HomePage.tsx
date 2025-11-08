import React from 'react';
import { Link } from 'react-router-dom';
import { PlannerIcon, RoadmapIcon, BrainIcon } from '../components/icons/Icons';

const quotes = [
    {
        text: "The future belongs to those who believe in the beauty of their dreams.",
        author: "Eleanor Roosevelt"
    },
    {
        text: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
        author: "Winston Churchill"
    },
    {
        text: "Believe you can and you're halfway there.",
        author: "Theodore Roosevelt"
    },
    {
        text: "The secret of getting ahead is getting started.",
        author: "Mark Twain"
    }
];


const HomePage: React.FC = () => {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center bg-white p-8 md:p-12 rounded-2xl shadow-sm">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 leading-tight">
            "{randomQuote.text}"
          </h1>
          <p className="mt-4 text-lg md:text-xl text-gray-500">- {randomQuote.author}</p>
          <p className="mt-8 text-base md:text-lg text-gray-600">
            Your all-in-one hub for academic success and career planning. We provide the tools and resources to help you thrive.
          </p>
          <Link
            to="/tools"
            className="mt-8 inline-block bg-sky-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:bg-sky-600 transition-transform transform hover:scale-105 duration-300"
          >
            Explore AI Tools
          </Link>
        </div>
      </section>

      {/* Features Highlight Section */}
      <section>
        <h2 className="text-3xl font-bold text-center mb-10">What We Offer</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <FeatureCard
            icon={<RoadmapIcon className="w-10 h-10 text-sky-500" />}
            title="Career Roadmaps"
            description="Clear, step-by-step guides for popular tech careers, curated to give you a competitive edge."
            link="/features"
          />
          <FeatureCard
            icon={<PlannerIcon className="w-10 h-10 text-purple-500" />}
            title="AI-Powered Planners"
            description="Generate personalized study schedules and career plans in seconds with our smart tools."
            link="/tools"
          />
          <FeatureCard
            icon={<BrainIcon className="w-10 h-10 text-emerald-500" />}
            title="Student Resources"
            description="Access a curated collection of notes, productivity tips, and mental health advice."
            link="/features"
          />
        </div>
      </section>
    </div>
  );
};

interface FeatureCardProps {
    icon: React.ReactNode;
    title: string;
    description: string;
    link: string;
}

const FeatureCard: React.FC<FeatureCardProps> = ({ icon, title, description, link }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col items-center text-center">
        <div className="bg-slate-100 p-4 rounded-full mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-semibold mb-2">{title}</h3>
        <p className="text-gray-600 flex-grow">{description}</p>
        <Link to={link} className="mt-4 text-sky-600 font-semibold hover:underline">
            Learn More &rarr;
        </Link>
    </div>
);


export default HomePage;