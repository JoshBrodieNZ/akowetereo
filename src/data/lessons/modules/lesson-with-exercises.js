/* eslint-disable import/no-anonymous-default-export */
/**
 * Sample lesson demonstrating embedded exercises
 * This lesson uses the new structure that allows exercises to be included
 * within the lesson flow, rather than only at the end.
 */
export default {
  id: 'lesson-with-exercises',
  title: 'Lesson With Embedded Exercises',
  description: 'A demonstration of exercises integrated into the lesson flow',
  level: 1,
  tags: ['demo', 'exercises'],
  content: [
    {
      title: 'Introduction',
      elements: [
        {
          type: 'text',
          content: `# Welcome to Embedded Exercises Demo

This lesson demonstrates how exercises can be embedded directly within the lesson flow.

In this approach, learning and practice are integrated more closely, allowing for immediate application of concepts.`
        },
        {
          type: 'note',
          content: 'Note: This is a demonstration lesson. In a real lesson, the content would be about te reo Māori grammar concepts.'
        }
      ]
    },
    {
      title: 'Explanation of First Concept',
      elements: [
        {
          type: 'text',
          content: `## First Grammar Concept

[Placeholder for explanation of first grammar concept]

This would be a detailed explanation with examples and context.`
        },
        {
          type: 'example',
          sentence: '[Te reo Māori example sentence placeholder]',
          translation: '[English translation placeholder]',
          breakdown: {
            sentence: [{ 
              text: '[Full sentence placeholder]', 
              explanation: '[Explanation placeholder]', 
              translation: '[Translation placeholder]' 
            }],
            clause: [],
            phrase: [],
            word: []
          }
        }
      ]
    },
    {
      title: 'Practice: First Concept',
      elements: [
        {
          type: 'exercise-ref',
          exerciseId: 'exercise-sample-1',
          context: 'Now let\'s practice what we\'ve just learned about the first concept.',
        }
      ]
    },
    {
      title: 'Explanation of Second Concept',
      elements: [
        {
          type: 'text',
          content: `## Second Grammar Concept

[Placeholder for explanation of second grammar concept]

This builds on what we learned in the first section and introduces new elements.`
        },
        {
          type: 'example',
          sentence: '[Second te reo Māori example sentence placeholder]',
          translation: '[English translation placeholder]',
          breakdown: {
            sentence: [{ 
              text: '[Full sentence placeholder]', 
              explanation: '[Explanation placeholder]', 
              translation: '[Translation placeholder]' 
            }],
            clause: [],
            phrase: [],
            word: []
          }
        }
      ]
    },
    {
      title: 'Practice: Second Concept',
      elements: [
        {
          type: 'exercise-ref',
          exerciseId: 'exercise-sample-2',
          context: 'Let\'s practice the second concept we just learned.'
        }
      ]
    },
    {
      title: 'Combining Concepts',
      elements: [
        {
          type: 'text',
          content: `## Putting It All Together

[Placeholder for explanation of how the two concepts work together]

Now we'll see how these concepts can be combined in more complex sentences.`
        },
        {
          type: 'example',
          sentence: '[Combined concepts example sentence placeholder]',
          translation: '[English translation placeholder]',
          breakdown: {
            sentence: [{ 
              text: '[Full sentence placeholder]', 
              explanation: '[Explanation placeholder]', 
              translation: '[Translation placeholder]' 
            }],
            clause: [],
            phrase: [],
            word: []
          }
        }
      ]
    },
    {
      title: 'Final Practice',
      elements: [
        {
          type: 'exercise-ref',
          exerciseId: 'exercise-sample-combined',
          context: 'Let\'s review everything we\'ve learned in this lesson.',
          instructionOverride: 'This exercise will test your understanding of both concepts and how they work together.'
        }
      ]
    },
    {
      title: 'Conclusion',
      elements: [
        {
          type: 'text',
          content: `# Congratulations!

You've completed this lesson which demonstrated embedded exercises.

Key benefits of this approach:
1. Immediate practice reinforces learning
2. Concepts are broken into manageable chunks
3. Learning and practice are integrated throughout`
        }
      ]
    }
  ]
};