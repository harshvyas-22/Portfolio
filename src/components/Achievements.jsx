import React from 'react';
import SectionTitle from './SectionTitle';
import { achievements } from '../data/portfolioData.jsx';
import { FaCertificate } from 'react-icons/fa';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 bg-secondary-bg">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <SectionTitle id="achievements-title">Achievements</SectionTitle>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {achievements.map((a, idx) => (
            <div key={idx} className="tile">
              <div className="tile-inner bg-primary-bg rounded-lg p-6 shadow-md hover:shadow-accent-1/20 transition-shadow">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-lg font-semibold text-accent-1 font-mono">{a.title}</h4>
                  <FaCertificate className="text-accent-2" />
                </div>
                <p className="text-sm text-text-secondary mb-4">{a.detail}</p>
                {a.certificateLink && (
                  <a href={a.certificateLink} target="_blank" rel="noreferrer" className="inline-block mt-2 px-3 py-2 text-sm rounded border-2 border-accent-1 text-accent-1 hover:bg-accent-1 hover:text-primary-bg transition-colors">View Certificate</a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Achievements;
