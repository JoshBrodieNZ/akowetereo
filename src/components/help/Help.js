import React from 'react';
import { Link } from 'react-router-dom';
import './Help.css';

/**
 * Help page component that provides an overview of the application's features
 * and important information about how progress is stored and managed
 * 
 * @returns {React.ReactElement} The Help page UI
 */
const Help = () => {
  return (
    <div className="help-page">
      <div className="help-container">
        <h1 className="help-title">Help & Support</h1>
        
        <div className="help-content">
          <section className="help-section">
            <h2>Application Overview</h2>
            <p>
              Ako Wetereo is designed to help you learn te reo Māori grammar through interactive
              lessons, exercises, and vocabulary practice. The application focuses on providing
              clear explanations and practical examples to build your understanding of sentence 
              structure and grammatical concepts in te reo Māori.
            </p>
          </section>
          
          <section className="help-section">
            <h2>Main Features</h2>
            
            <div className="feature-block">
              <h3>Lesson Streams</h3>
              <p>
                Lessons are organized into thematic streams that build your knowledge progressively.
                Each stream focuses on a set of related grammatical concepts, with individual lessons
                that introduce and explain these concepts step by step.
              </p>
              <p>
                <Link to="/lessons" className="feature-link">Go to Lessons</Link>
              </p>
            </div>
            
            <div className="feature-block">
              <h3>Interactive Exercises</h3>
              <p>
                Practice what you've learned through interactive exercises that test your understanding.
                Exercises are linked to lessons and provide immediate feedback to help reinforce your
                learning.
              </p>
            </div>
            
            <div className="feature-block">
              <h3>Vocabulary Practice</h3>
              <p>
                Build your vocabulary through categorized word lists and flashcard practice sessions.
                The vocabulary system uses spaced repetition to help you efficiently learn and remember
                new words, focusing more on words you find challenging.
              </p>
              <p>
                <Link to="/vocabulary" className="feature-link">Go to Vocabulary</Link>
              </p>
            </div>
            
            <div className="feature-block">
              <h3>Grammar Reference</h3>
              <p>
                Access a comprehensive reference guide to te reo Māori grammar concepts. The grammar
                reference provides detailed explanations of language structures, with examples that
                illustrate how each concept works in practice.
              </p>
              <p>
                <Link to="/grammar" className="feature-link">Go to Grammar Reference</Link>
              </p>
            </div>
            
            <div className="feature-block">
              <h3>Sentence Highlighter</h3>
              <p>
                Explore the structure of te reo Māori sentences through our interactive sentence
                highlighter. This tool breaks down sentences at different levels (sentence, clause,
                phrase, and word) to help you understand how the parts work together.
              </p>
              
              <div className="sentence-highlighter-example">
                <h4>How to Use the Sentence Highlighter</h4>
                
                <div className="highlighter-step">
                  <div className="step-number">1</div>
                  <div className="step-content">
                    <p><strong>Click "Analyse this sentence"</strong> when you see it under example sentences in lessons or the grammar reference.</p>
                    <div className="example-image step-1-image">
                      <div className="button-example">Analyse this sentence</div>
                    </div>
                  </div>
                </div>
                
                <div className="highlighter-step">
                  <div className="step-number">2</div>
                  <div className="step-content">
                    <p><strong>Select a grammatical level</strong> to analyze (Sentence, Clause, Phrase, or Word).</p>
                    <div className="example-image step-2-image">
                      <div className="level-buttons-example">
                        <span className="level-btn-example active">Sentence</span>
                        <span className="level-btn-example">Clause</span>
                        <span className="level-btn-example">Phrase</span>
                        <span className="level-btn-example">Word</span>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="highlighter-step">
                  <div className="step-number">3</div>
                  <div className="step-content">
                    <p><strong>Click on any highlighted element</strong> in the sentence to see its explanation.</p>
                    <div className="example-image step-3-image">
                      <div className="sentence-example">
                        <span className="element-example">Kei te</span>
                        <span className="element-example selected">haere</span>
                        <span className="element-example">au</span>
                        <span className="element-example">ki te kura</span>
                      </div>
                      <div className="explanation-example">
                        <p><strong>haere</strong>: This is the verb meaning "to go" or "to move". Here it forms the action part of the verb phrase.</p>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="highlighter-step">
                  <div className="step-number">4</div>
                  <div className="step-content">
                    <p><strong>Change levels</strong> to see a more detailed or broader analysis.</p>
                    <div className="level-change-example">
                      <p>At <strong>Sentence level</strong> - View the overall structure</p>
                      <p>At <strong>Clause level</strong> - See main components like verb and noun phrases</p>
                      <p>At <strong>Phrase level</strong> - Examine how phrases are constructed</p>
                      <p>At <strong>Word level</strong> - Understand individual words and particles</p>
                    </div>
                  </div>
                </div>
                
                <div className="highlighter-step">
                  <div className="step-number">5</div>
                  <div className="step-content">
                    <p><strong>Phrase Structure</strong>: At the phrase level, you'll also see a breakdown of the phrase structure showing the nucleus and peripheries.</p>
                    <div className="example-image phrase-structure-example">
                      <div className="structure-parts">
                        <div className="structure-part preposed">Preposed periphery</div>
                        <div className="structure-part nucleus">Nucleus</div>
                        <div className="structure-part postposed">Postposed periphery</div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="highlighter-tip">
                  <p><strong>Tip:</strong> Click the expand icon <span className="expand-icon-example">⤢</span> to open the analyzer in a larger, full-screen view for easier reading.</p>
                </div>
              </div>
            </div>
            
            <div className="feature-block">
              <h3>Glossary</h3>
              <p>
                The glossary provides definitions and explanations of grammatical terms used throughout
                the application. Terms in lessons and the grammar reference are linked to the glossary,
                allowing you to quickly check unfamiliar concepts.
              </p>
            </div>
          </section>
          
          <section className="help-section">
            <h2>How Your Progress Is Stored</h2>
            <p>
              This application stores your learning progress directly in your web browser using a 
              technology called "localStorage." This is important to understand because:
            </p>
            
            <div className="storage-info-block">
              <h3>Browser-Based Storage</h3>
              <p>
                Your progress is saved only in the current browser on your current device. This includes:
              </p>
              <ul>
                <li>Completed lessons and exercises</li>
                <li>Vocabulary learning progress</li>
                <li>Words marked as "known" or "learning"</li>
                <li>Your settings and preferences</li>
              </ul>
            </div>
            
            <div className="storage-info-block">
              <h3>Important Limitations</h3>
              <ul>
                <li>
                  <strong>Switching Browsers:</strong> If you switch to a different browser (from Chrome to Firefox, for example),
                  your progress will not be available in the new browser.
                </li>
                <li>
                  <strong>Private/Incognito Mode:</strong> If you use your browser's private or incognito mode,
                  your progress will not be saved when you close the browsing session.
                </li>
                <li>
                  <strong>Clearing Browser Data:</strong> If you clear your browser data or cookies,
                  your progress may be lost depending on your selected clearing options.
                </li>
                <li>
                  <strong>Different Devices:</strong> Your progress on one device (like your computer)
                  will not automatically appear on another device (like your phone).
                </li>
              </ul>
            </div>
            
            <div className="storage-info-block">
              <h3>Backing Up Your Progress</h3>
              <p>
                You can export your progress data from the Settings page and save it to your computer.
                If you need to restore your progress (after clearing browser data or on a new device),
                you can import this saved data.
              </p>
              <p>
                <Link to="/settings" className="feature-link">Go to Settings</Link>
              </p>
            </div>
          </section>
          
          <section className="help-section faq">
            <h2>Frequently Asked Questions</h2>
            
            <div className="faq-item">
              <h3>I'm using a different computer. Where is my progress?</h3>
              <p>
                Your progress is stored only on the device where you originally used the application.
                If you want to continue with your progress on a new device, you'll need to export your 
                progress data from your original device and import it on the new one through the Settings page.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>Why did my progress disappear after clearing my browser history?</h3>
              <p>
                When you clear your browser data, you might have selected an option that clears "localStorage"
                or "site data." This removes all saved progress from the application. To avoid this in the future,
                either be selective about what you clear or export your progress before clearing browser data.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>Can I use this application offline?</h3>
              <p>
                This application requires an internet connection to load initially, but most features
                will continue to work for a while even if your connection drops. However, for the best
                experience, a stable internet connection is recommended.
              </p>
            </div>
            
            <div className="faq-item">
              <h3>How do I reset my progress?</h3>
              <p>
                You can reset all your progress by going to the Settings page and clicking the "Reset Progress"
                button. This will remove all your saved progress, and you'll start fresh. This action cannot
                be undone unless you've exported your progress beforehand.
              </p>
            </div>
          </section>
          
          <section className="help-section">
            <h2>Need More Help?</h2>
            <p>
              The content here is provided as-is.</p><p> At this stage, if you're here, you were probably referred directly by the developer and can report any bugs or issues.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Help;