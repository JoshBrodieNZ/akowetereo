import React from 'react';
import './PolicyPages.css';

/**
 * Privacy Policy page component that explains the application's data practices
 * with focus on local storage usage and minimal data collection
 * 
 * @returns {React.ReactElement} The Privacy Policy page UI
 */
const PrivacyPolicy = () => {
  return (
    <div className="policy-page">
      <div className="policy-container">
        <h1 className="policy-title">Privacy Policy</h1>
        
        <div className="policy-content">
          <section className="policy-section">
            <h2>Data Storage</h2>
            <p>
              All user progress and preferences in this application are stored locally in your browser 
              using browser localStorage. This means:
            </p>
            <ul>
              <li>Your learning progress remains on your device</li>
              <li>No user data is transmitted to or stored on our servers</li>
              <li>Your progress will persist between sessions on the same device and browser</li>
              <li>Clearing your browser data will erase your saved progress</li>
            </ul>
            
            <p>
              For backup purposes, the application provides an export/import feature that allows you to
              save your progress data as a text string that you can store elsewhere and reimport if needed.
            </p>
          </section>
          
          <section className="policy-section">
            <h2>No Data Collection</h2>
            <p>
              This website does not collect, store, or transmit any personal information about you.
              We do not use cookies for tracking, analytics, or advertising purposes.
            </p>
            <p>
              We do not:
            </p>
            <ul>
              <li>Collect personal identifiers</li>
              <li>Track your usage patterns</li>
              <li>Share or sell any user data</li>
              <li>Use third-party analytics services</li>
            </ul>
          </section>
          
          <section className="policy-section">
            <h2>Hosting Provider Logs</h2>
            <p>
              While this application collects no data about you, our hosting provider may automatically
              collect standard server logs, which might include:
            </p>
            <ul>
              <li>IP addresses</li>
              <li>Browser type and version</li>
              <li>Access times and dates</li>
              <li>Referring website addresses</li>
              <li>Other technical network information</li>
            </ul>
            <p>
              This information is typically used for server administration, security, and technical 
              troubleshooting purposes. It is not used to personally identify users of this application.
            </p>
          </section>
          
          <section className="policy-section">
            <h2>Third-Party Content</h2>
            <p>
              This application may contain links to external websites or resources. This privacy policy
              applies only to our application. We are not responsible for the privacy practices or content
              of any third-party sites.
            </p>
          </section>
          
          <section className="policy-section">
            <h2>Children's Privacy</h2>
            <p>
              This application does not collect personal information from anyone, including children
              under the age of 13. All learning progress is stored locally on the user's device.
            </p>
          </section>
          
          <section className="policy-section">
            <h2>Changes to This Policy</h2>
            <p>
              Any changes to our privacy policy will be posted on this page. Since we don't collect
              user contact information, we cannot notify users directly of policy changes.
            </p>
          </section>
          
          <section className="policy-section">
            <h2>Contact</h2>
            <p>
              If you have questions about this privacy policy or our data practices, please contact
              the application administrators through the provided feedback channels.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;