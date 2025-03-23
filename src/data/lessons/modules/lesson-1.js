// Lesson 1: Basic Sentence Structure
export default {
  id: 'lesson-1',
  title: 'Basic Sentence Structure',
  description: 'Learn the fundamental word order in te reo Māori sentences.',
  exercise: 'exercise-1',
  content: [
    {
      title: 'Word Order in Te Reo Māori',
      text: `## Word Order Differences

In te reo Māori, [[ref|sentences|rerenga]] typically follow a different pattern than English. 

The basic word order is:
* **[[ref|Verb-Subject-Object|sentence-structure]]** (VSO) in te reo Māori
* Compared to English which uses Subject-Verb-Object (SVO)

> Understanding this fundamental difference is key to forming correct sentences.`
    },
    {
      title: 'Sentence Components',
      text: `A te reo Māori [[ref|sentence|rerenga]] has three main components:

1. The [[ref|predicate|kianga]] - what is being said
2. The [[ref|subject|tuingoa]] - who or what we're talking about
3. Comments - additional information

These form the building blocks of every sentence you'll create.`,
      explanation: `These components form a complete thought and can be analysed at different levels:

| Level | Description | Te Reo Term |
|-------|-------------|-------------|
| [[ref&#124;Sentence&#124;rerenga]] | Complete thought | Rerenga |
| [[ref&#124;Clause&#124;kianga]] | Contains a subject and predicate | Kianga |
| [[ref&#124;Phrase&#124;kianga]] | Group of related words | Kianga |
| [[ref&#124;Word&#124;tumu]] | Single unit of language | Tumu |

Understanding these levels helps break down complex sentences.`
    },
    {
      title: 'Simple Verbal Sentence Example',
      examples: [
        {
          sentence: 'Kei te kai a Mere i te āporo.',
          translation: 'Mary is eating the apple.',
          breakdown: {
            sentence: [
              {
                text: 'Kei te kai a Mere i te āporo.',
                explanation: 'This is a complete verbal sentence (reremahi) in the present continuous tense.',
                translation: 'Mary is eating the apple.'
              }
            ],
            clause: [
              {
                text: 'Kei te kai a Mere',
                explanation: 'This is the main clause (aho motuhake) stating who is doing the action.',
                translation: 'Mary is eating'
              },
              {
                text: 'i te āporo',
                explanation: 'This is the object clause showing what is being acted upon.',
                translation: 'the apple'
              }
            ],
            phrase: [
              {
                text: 'Kei te kai',
                explanation: 'This is a verb phrase (kīanga tūmahi) with the present continuous marker and verb.',
                translation: 'is eating'
              },
              {
                text: 'a Mere',
                explanation: 'This is a noun phrase (kīanga tūingoa) with the personal article \'a\' and a proper noun.',
                translation: 'Mary'
              },
              {
                text: 'i te āporo',
                explanation: 'This is a prepositional phrase (kīanga pūhono) showing the direct object with the marker \'i\'.',
                translation: 'the apple'
              }
            ],
            word: [
              {
                text: 'Kei',
                explanation: 'Present tense marker (pūmahi) forming part of \'kei te\'.',
                translation: 'present tense marker'
              },
              {
                text: 'te',
                explanation: 'Part of the verbal particle \'kei te\' indicating present continuous tense.',
                translation: 'present continuous marker'
              },
              {
                text: 'kai',
                explanation: 'Transitive verb (tūmahi whiti) meaning \'to eat\'.',
                translation: 'eat'
              },
              {
                text: 'a',
                explanation: 'Personal article (pūmoko) used before proper nouns.',
                translation: 'personal article'
              },
              {
                text: 'Mere',
                explanation: 'Proper noun (tūmoko) - a person\'s name.',
                translation: 'Mary'
              },
              {
                text: 'i',
                explanation: 'Object marker (pūhono) used with transitive verbs to indicate direct object.',
                translation: 'object marker'
              },
              {
                text: 'te',
                explanation: 'Definite article (pū tautuhi) - \'the\'.',
                translation: 'the'
              },
              {
                text: 'āporo',
                explanation: 'Common noun (tūingoa) - \'apple\'.',
                translation: 'apple'
              }
            ]
          }
        }
      ]
    }
  ]
};