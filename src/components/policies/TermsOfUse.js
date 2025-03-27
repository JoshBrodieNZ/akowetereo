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
                <strong>Respectful Usage:</strong> Users agree to approach the language with respect, 
                acknowledging te reo Māori as a taonga (treasure) of Māori culture.
              </li>
              <li>
                <strong>Critical Engagement:</strong> Users are encouraged to critically engage with the 
                content and cross-reference with other learning resources.
              </li>
            </ul>
          </section>
          
          <section className="policy-section">
            <h2>Content Status</h2>
            <p>
              Content in this application may be marked with validation status:
            </p>
            <ul>
              <li>
                <strong>Placeholder Content:</strong> Clearly labeled content that is awaiting review 
                by language experts and should be treated as potentially inaccurate.
              </li>
              <li>
                <strong>Validated Content:</strong> Content that has undergone review but should 
                still be approached with an understanding of the non-expert nature of this resource.
              </li>
            </ul>
          </section>
          
          <section className="policy-section">
            <h2>External Resources</h2>
            <p>
              We recommend the following authoritative resources for te reo Māori learning:
            </p>
            <ul>
              <li>He Pātaka Kupu (Māori Dictionary)</li>
              <li>Te Taura Whiri i te Reo Māori (Māori Language Commission)</li>
              <li>University and wānanga te reo Māori courses</li>
              <li>Publications by established Māori language scholars</li>
            </ul>
          </section>
          
          <section className="policy-section">
            <h2>License and Usage</h2>
            <p>
              This application is provided for personal educational use. Users may not:
            </p>
            <ul>
              <li>Redistribute or commercially exploit the content</li>
              <li>Misrepresent the content as authoritative or officially endorsed</li>
              <li>Modify or create derivative works without permission</li>
            </ul>
          </section>
          
          <section className="policy-section">
            <h2>Feedback and Corrections</h2>
            <p>
              We welcome feedback on content accuracy and invite corrections from knowledgeable users.
              This collaborative approach helps improve the quality of the resource for all learners.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfUse;