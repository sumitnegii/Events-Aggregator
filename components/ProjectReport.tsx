
import React from 'react';

const ProjectReport: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-indigo-600 p-10 text-white">
          <h1 className="text-4xl font-black mb-2">Technical Project Report</h1>
          <p className="text-indigo-100 text-lg">Sydney Events Aggregator: Full-Stack Pipeline & Discovery Platform</p>
        </div>
        
        <div className="p-10 prose prose-indigo max-w-none">
          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">1. Executive Summary</h2>
            <p className="text-gray-600 leading-relaxed">
              The <strong>Sydney Events Aggregator</strong> is a production-ready discovery platform designed to solve the fragmented event landscape in Sydney, Australia. 
              The system automates the lifecycle of event data—from raw web scraping to lead generation and administrative oversight. 
              By leveraging modern web technologies and Generative AI, the platform provides a seamless experience for both public users looking for entertainment 
              and administrators managing the content pipeline.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">2. System Architecture</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-indigo-600 mb-2 uppercase text-xs tracking-widest">Frontend Stack</h3>
                <ul className="text-sm text-gray-600 space-y-2 list-disc pl-4">
                  <li><strong>React 19:</strong> Component-based UI with modern hooks.</li>
                  <li><strong>Tailwind CSS:</strong> Utility-first responsive design.</li>
                  <li><strong>React Router 7:</strong> Client-side routing for seamless navigation.</li>
                  <li><strong>Gemini SDK:</strong> Real-time AI recommendation engine.</li>
                </ul>
              </div>
              <div className="bg-gray-50 p-6 rounded-2xl border border-gray-100">
                <h3 className="font-bold text-indigo-600 mb-2 uppercase text-xs tracking-widest">Backend Logic</h3>
                <ul className="text-sm text-gray-600 space-y-2 list-disc pl-4">
                  <li><strong>Scraping Pipeline:</strong> Automated data collection simulation.</li>
                  <li><strong>State Management:</strong> Persistent storage simulation for users and leads.</li>
                  <li><strong>Google OAuth:</strong> Secure administrative authentication flow.</li>
                  <li><strong>Change Detection:</strong> Hash-based event comparison logic.</li>
                </ul>
              </div>
            </div>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">3. Event Scraping & Update Pipeline</h2>
            <p className="text-gray-600 mb-4">
              The core value of the application lies in its automated data pipeline. The system follows a structured workflow:
            </p>
            <ol className="space-y-4 text-gray-600 list-decimal pl-5">
              <li>
                <strong>Extraction:</strong> The system simulates scraping from sources like <em>Eventbrite</em>, <em>Meetup</em>, and <em>Sydney.com</em>.
              </li>
              <li>
                <strong>Change Detection:</strong> Each event is hashed. During new scraping cycles, hashes are compared against existing records.
              </li>
              <li>
                <strong>Status Management:</strong>
                <ul className="list-disc pl-5 mt-2 space-y-1">
                  <li><span className="font-bold text-blue-600">NEW:</span> Completely unique events discovered in the latest run.</li>
                  <li><span className="font-bold text-yellow-600">UPDATED:</span> Existing events where content (date, venue, desc) has changed.</li>
                  <li><span className="font-bold text-green-600">IMPORTED:</span> Events reviewed and approved by administrators for the public site.</li>
                </ul>
              </li>
            </ol>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">4. AI-Powered Personalization</h2>
            <p className="text-gray-600 leading-relaxed">
              Unlike traditional aggregators, this platform integrates <strong>Google Gemini AI</strong> to provide a conversational discovery interface. 
              The assistant performs real-time semantic analysis of user queries to recommend relevant events from the database, 
              improving user engagement and conversion rates for ticket leads.
            </p>
          </section>

          <section className="mb-10">
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">5. Lead Generation & Conversion</h2>
            <p className="text-gray-600 leading-relaxed">
              The public interface utilizes a "Lead-First" booking strategy. Before redirecting to external ticket providers, 
              users are prompted to join the community waitlist. This captures high-intent user data (emails with explicit consent), 
              creating a valuable marketing asset for event organizers.
            </p>
          </section>

          <section className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100">
            <h2 className="text-xl font-bold text-indigo-900 mb-2">Conclusion</h2>
            <p className="text-indigo-800 text-sm leading-relaxed">
              This project demonstrates a complete end-to-end engineering solution for content aggregation. 
              It balances automated backend processes with a high-fidelity frontend, ensuring data integrity 
              while maximizing user acquisition through AI-driven discovery.
            </p>
          </section>
        </div>

        <div className="bg-gray-50 p-6 text-center border-t border-gray-100">
          <button 
            onClick={() => window.print()} 
            className="text-indigo-600 font-bold flex items-center gap-2 mx-auto hover:text-indigo-700 transition-colors"
          >
            <i className="fa fa-print"></i>
            Download as PDF / Print Report
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProjectReport;
