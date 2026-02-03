import React, { useState, useEffect } from 'react';
import QuestionEditor from './QuestionEditor';
import './ExerciseEditor.css';

const ExerciseEditor = ({ exercise, onUpdate }) => {
  const [title, setTitle] = useState('');
  const [id, setId] = useState('');
  const [questions, setQuestions] = useState([]);
  const [selectedQuestionIndex, setSelectedQuestionIndex] = useState(null);
  
  useEffect(() => {
    if (exercise) {
      setTitle(exercise.title || '');
      setId(exercise.id || '');
      setQuestions(exercise.questions || []);
      // Don't reset selection on updates, relying on parent key to reset on exercise switch
    }
  }, [exercise]);
  
  // Instead of using useEffect to call onUpdate (which causes infinite loops),
  // we'll create update handlers that call onUpdate directly
  
  // Handle title change
  const handleTitleChange = (newTitle) => {
    setTitle(newTitle);
    if (exercise) {
      const updatedExercise = {
        ...exercise,
        title: newTitle,
        id,
        questions
      };
      onUpdate(updatedExercise);
    }
  };
  
  // Handle ID change
  const handleIdChange = (newId) => {
    setId(newId);
    if (exercise) {
      const updatedExercise = {
        ...exercise,
        title,
        id: newId,
        questions
      };
      onUpdate(updatedExercise);
    }
  };
  
  // Handle editing a question
  const handleQuestionSelect = (index) => {
    setSelectedQuestionIndex(index);
  };
  
  // Handle updating a question
  const handleQuestionUpdate = (updatedQuestion, index) => {
    const newQuestions = [...questions];
    newQuestions[index] = updatedQuestion;
    setQuestions(newQuestions);
    
    // Directly update the parent component
    if (exercise) {
      const updatedExercise = {
        ...exercise,
        title,
        id,
        questions: newQuestions
      };
      onUpdate(updatedExercise);
    }
  };
  
  // Handle adding a new question
  const handleAddQuestion = (type) => {
    let newQuestion;
    
    // Create template based on question type
    switch (type) {
      case 'multiple-choice':
        newQuestion = {
          type: 'multiple-choice',
          questionText: 'New multiple choice question',
          options: ['Option 1', 'Option 2', 'Option 3', 'Option 4'],
          correctAnswer: 'Option 1',
          correctFeedback: 'Correct! Well done.',
          incorrectFeedback: 'That\'s not correct. Try again.'
        };
        break;
        
      case 'matching':
        newQuestion = {
          type: 'matching',
          questionText: 'Match the following items:',
          pairs: [
            { left: 'Item 1', right: 'Definition 1' },
            { left: 'Item 2', right: 'Definition 2' }
          ],
          correctFeedback: 'Great job! You\'ve matched all items correctly.',
          incorrectFeedback: 'Some matches are incorrect. Try again.'
        };
        break;
        
      case 'word-arrangement':
        newQuestion = {
          type: 'word-arrangement',
          questionText: 'Arrange the words to form a correct sentence:',
          sourceText: 'Original sentence to translate',
          targetLanguage: 'Target language',
          words: ['Word1', 'Word2', 'Word3', 'Word4'],
          correctSentence: 'Word1 Word2 Word3 Word4',
          correctFeedback: 'Correct! That\'s the right word order.',
          incorrectFeedback: 'That\'s not the correct word order. Try again.'
        };
        break;
        
      case 'section-selection':
        newQuestion = {
          type: 'section-selection',
          questionText: 'Select the correct part of the sentence:',
          sections: ['Section 1', 'Section 2', 'Section 3', 'Section 4'],
          correctSectionIndex: 0,
          instructionText: 'Click on the part that matches the description.',
          note: 'Optional note about this question',
          correctFeedback: 'Correct! You selected the right part.',
          incorrectFeedback: 'That\'s not the right section. Try again.'
        };
        break;

      case 'true-false':
        newQuestion = {
          type: 'true-false',
          statement: 'Enter a statement to evaluate as true or false',
          correctAnswer: true,  // Boolean true/false
          correctFeedback: 'Correct! That\'s right.',
          incorrectFeedback: 'That\'s not correct. Try again.'
        };
        break;
        
      default:
        newQuestion = {
          type: 'multiple-choice',
          questionText: 'New question',
          options: ['Option 1', 'Option 2'],
          correctAnswer: 'Option 1',
          correctFeedback: 'Correct!',
          incorrectFeedback: 'Incorrect!'
        };
    }
    
    const newQuestions = [...questions, newQuestion];
    setQuestions(newQuestions);
    setSelectedQuestionIndex(newQuestions.length - 1);
    
    // Directly update the parent component
    if (exercise) {
      const updatedExercise = {
        ...exercise,
        title,
        id,
        questions: newQuestions
      };
      onUpdate(updatedExercise);
    }
  };
  
  // Handle deleting a question
  const handleDeleteQuestion = (index) => {
    const newQuestions = [...questions];
    newQuestions.splice(index, 1);
    setQuestions(newQuestions);
    
    if (selectedQuestionIndex === index) {
      setSelectedQuestionIndex(null);
    } else if (selectedQuestionIndex > index) {
      setSelectedQuestionIndex(selectedQuestionIndex - 1);
    }
    
    // Directly update the parent component
    if (exercise) {
      const updatedExercise = {
        ...exercise,
        title,
        id,
        questions: newQuestions
      };
      onUpdate(updatedExercise);
    }
  };
  
  // Handle reordering questions
  const handleMoveQuestion = (index, direction) => {
    if ((direction === 'up' && index === 0) || 
        (direction === 'down' && index === questions.length - 1)) {
      return; // Can't move further in this direction
    }
    
    const newQuestions = [...questions];
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    
    // Swap questions
    [newQuestions[index], newQuestions[targetIndex]] = 
    [newQuestions[targetIndex], newQuestions[index]];
    
    setQuestions(newQuestions);
    
    // Update selected index if it was one of the moved questions
    if (selectedQuestionIndex === index) {
      setSelectedQuestionIndex(targetIndex);
    } else if (selectedQuestionIndex === targetIndex) {
      setSelectedQuestionIndex(index);
    }
    
    // Directly update the parent component
    if (exercise) {
      const updatedExercise = {
        ...exercise,
        title,
        id,
        questions: newQuestions
      };
      onUpdate(updatedExercise);
    }
  };
  
  return (
    <div className="exercise-editor">
      <div className="exercise-meta-editor">
        <div className="form-group">
          <label htmlFor="exercise-title">Exercise Title:</label>
          <input
            id="exercise-title"
            type="text"
            value={title}
            onChange={(e) => handleTitleChange(e.target.value)}
            placeholder="Enter exercise title"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="exercise-id">Exercise ID:</label>
          <input
            id="exercise-id"
            type="text"
            value={id}
            onChange={(e) => handleIdChange(e.target.value)}
            placeholder="Enter exercise ID (e.g., exercise-1)"
          />
        </div>
      </div>
      
      <div className="questions-editor">
        <div className="questions-list">
          <h3>Questions ({questions.length})</h3>
          
          {questions.length > 0 ? (
            <div className="questions-list-items">
              {questions.map((question, index) => (
                <div 
                  key={index}
                  className={`question-list-item ${selectedQuestionIndex === index ? 'selected' : ''}`}
                >
                  <div 
                    className="question-list-content"
                    onClick={() => handleQuestionSelect(index)}
                  >
                    <span className="question-number">{index + 1}</span>
                    <span className="question-type">{question.type}</span>
                    <span className="question-text">{question.questionText}</span>
                  </div>
                  
                  <div className="question-list-actions">
                    <button 
                      className="move-up-btn"
                      onClick={() => handleMoveQuestion(index, 'up')}
                      disabled={index === 0}
                      title="Move up"
                    >
                      ↑
                    </button>
                    <button 
                      className="move-down-btn"
                      onClick={() => handleMoveQuestion(index, 'down')}
                      disabled={index === questions.length - 1}
                      title="Move down"
                    >
                      ↓
                    </button>
                    <button 
                      className="delete-question-btn"
                      onClick={() => handleDeleteQuestion(index)}
                      title="Delete question"
                    >
                      ×
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="no-questions">No questions yet. Add one below.</p>
          )}
          
          <div className="add-question-controls">
            <h4>Add Question:</h4>
            <div className="question-type-buttons">
              <button onClick={() => handleAddQuestion('multiple-choice')}>
                Multiple Choice
              </button>
              <button onClick={() => handleAddQuestion('matching')}>
                Matching
              </button>
              <button onClick={() => handleAddQuestion('word-arrangement')}>
                Word Arrangement
              </button>
              <button onClick={() => handleAddQuestion('section-selection')}>
                Section Selection
              </button>
              <button onClick={() => handleAddQuestion('true-false')}>
                True/False
              </button>
            </div>
          </div>
        </div>
        
        <div className="question-detail-editor">
          {selectedQuestionIndex !== null && questions[selectedQuestionIndex] ? (
            <QuestionEditor 
              question={questions[selectedQuestionIndex]}
              onUpdate={(updatedQuestion) => handleQuestionUpdate(updatedQuestion, selectedQuestionIndex)}
            />
          ) : (
            <div className="no-question-selected">
              <p>Select a question to edit or add a new one</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ExerciseEditor;