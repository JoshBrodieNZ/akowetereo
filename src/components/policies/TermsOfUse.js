import React from 'react';
import './PolicyPages.css';

/**
 * Terms of Use page component that explains the application's terms of use
 * including educational content disclaimer and usage guidelines
 * 
 * @returns {React.ReactElement} The Terms of Use page UI
 */
const TermsOfUse = () => {
  return (
    <div className="policy-page">
      <div className="policy-container">
        <h1 className="policy-title">Terms of Use</h1>
        
        <div className="policy-content">
          <section className="policy-section">
            <h2>Educational Content Disclaimer</h2>
            <p>
              The te reo Māori educational content provided in this application is created with care but is provided by non-experts.
              While we strive for accuracy and quality, this material should not be relied upon as 100% correct or complete.
              Users are encouraged to refer to more authoritative sources for confirmation of linguistic details and cultural context.
            </p>
            
            <p>
              Te reo Māori is a living, evolving language with regional variations and ongoing scholarship.
              This application aims to support learning journeys but is not a replacement for formal education
              or guidance from fluent speakers and qualified teachers.
            </p>
          </section>
          
          <section className="policy-section">
            <h2>User Responsibilities</h2>
            <ul>
              <li>
                <strong>Supplementary Resource:</strong> This application should be used as a supplementary 
                learning resource, not as a definitive source of linguistic knowledge.
              </li>
              <li>
                <strong>Respectful Usage:</strong> Approach the language with respect, 
                acknowledging te reo Māori as a taonga (treasure) of Māori culture.
              </li>
              <li>
                <strong>Critical Engagement:</strong> Users are encouraged to critically engage with the 
                content and cross-reference with other learning resources.
              </li>
            </ul>
          </section>
          
          <section className="policy-section">
            <h2>License and Usage</h2>
            <p>
              The educational content provided by this application is licensed under the <a href="https://creativecommons.org/licenses/by-sa/4.0/" target="_blank" rel="noopener noreferrer">Creative Commons Attribution-ShareAlike 4.0 International License (CC BY-SA 4.0)</a>.
            </p>
            <p>
              This means you are free to:
            </p>
            <ul>
              <li>
                <strong>Share</strong> — copy and redistribute the material in any medium or format
              </li>
              <li>
                <strong>Adapt</strong> — remix, transform, and build upon the material for any purpose, even commercially
              </li>
            </ul>
            <p>
              Under the following terms:
            </p>
            <ul>
              <li>
                <strong>Attribution</strong> — You must give appropriate credit, provide a link to the license, and indicate if changes were made. You may do so in any reasonable manner, but not in any way that suggests the licensor endorses you or your use.
              </li>
              <li>
                <strong>ShareAlike</strong> — If you remix, transform, or build upon the material, you must distribute your contributions under the same license as the original.
              </li>
            </ul>
            <p>
              This licensing ensures that our educational materials remain freely accessible while encouraging community contribution and improvement. It also respects the communal nature of knowledge sharing that is fundamental to language preservation and education.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;