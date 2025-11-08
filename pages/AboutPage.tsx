import React from 'react';

const AboutPage: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 md:p-12 rounded-2xl shadow-sm">
      <div className="text-center">
        <h1 className="text-4xl font-bold">About PadhaiNest</h1>
        <p className="mt-2 text-lg text-gray-600">Empowering Students to Achieve Their Potential</p>
      </div>

      <div className="mt-10 space-y-8 text-gray-700 leading-relaxed">
        <section>
          <h2 className="text-2xl font-semibold mb-3 text-sky-600">Our Mission</h2>
          <p>
            The journey through college is filled with immense opportunities and significant challenges. 
            Students often find themselves juggling demanding coursework, planning for a future career, and maintaining their well-being. 
            Our mission is to simplify this journey. We aim to provide a comprehensive, user-friendly platform that helps students effectively manage their academics and career preparation, all in one place.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-semibold mb-3 text-purple-600">Why Use This Website?</h2>
          <p>
            In a sea of resources, it's easy to feel overwhelmed. PadhaiNest cuts through the noise by offering curated, AI-powered tools designed specifically for the modern student.
          </p>
          <ul className="mt-4 list-disc list-inside space-y-2">
            <li>
              <strong>AI-Powered Efficiency:</strong> Leverage artificial intelligence to create personalized study plans and career roadmaps, saving you time and effort.
            </li>
            <li>
              <strong>Clarity in Career Planning:</strong> Our detailed roadmaps demystify complex career paths, providing you with a clear, actionable guide to follow.
            </li>
            <li>
              <strong>Holistic Support:</strong> We go beyond academics. Our resources on productivity and mental health are designed to support your overall well-being.
            </li>
            <li>
              <strong>Clean and Simple UI:</strong> We believe tools should be intuitive. Our clean, minimal design ensures you can focus on what's important without distractions.
            </li>
          </ul>
        </section>

        <section className="text-center pt-6 border-t mt-12">
            <h3 className="text-xl font-semibold">Join us on the path to success!</h3>
            <p className="mt-2 text-gray-600">Let's build your future, together.</p>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;