// Example term using the new flexible elements structure
export default {
  id: 'example-new-format',
  term: 'New Format Example',
  maoriTerm: 'Tauira Hōputu Hou',
  shortDefinition: 'An example demonstrating the new flexible elements structure for grammar terms',
  validated: false,
  
  // Flexible content elements that can be arranged in any order
  elements: [
    {
      type: 'text',
      content: `## Flexible Grammar Term Structure

This term demonstrates how the new flexible structure works for grammar references. 
With this approach, content can be arranged in any order, mixing different element 
types as needed for optimal presentation.

Key benefits include:
* More natural content flow
* Better organization of related concepts
* Ability to intersperse examples with explanations
* Flexibility to add new element types in the future`
    },
    {
      type: 'example',
      maori: 'Kei te ako au i te reo Māori.',
      english: 'I am learning te reo Māori.',
      explanation: 'This is an example sentence showing a verbal sentence with present continuous tense.',
      breakdown: {
        sentence: [
          {
            text: 'Kei te ako au i te reo Māori.',
            explanation: 'This is a complete sentence following the verb-subject-object pattern common in te reo Māori.',
            translation: 'I am learning te reo Māori.'
          }
        ],
        word: [
          {
            text: 'Kei te',
            explanation: 'Present continuous tense marker.',
            translation: 'am/is/are'
          },
          {
            text: 'ako',
            explanation: 'The verb "to learn" or "to study".',
            translation: 'learning'
          },
          {
            text: 'au',
            explanation: 'First person singular pronoun.',
            translation: 'I'
          },
          {
            text: 'i',
            explanation: 'Object marker introducing the direct object.',
            translation: '(object marker)'
          },
          {
            text: 'te',
            explanation: 'The definite article.',
            translation: 'the'
          },
          {
            text: 'reo',
            explanation: 'The noun meaning "language".',
            translation: 'language'
          },
          {
            text: 'Māori',
            explanation: 'The name of the language.',
            translation: 'Māori'
          }
        ]
      }
    },
    {
      type: 'note',
      content: 'This term is just an example to show the structure - it doesn\'t contain real grammar information.'
    },
    {
      type: 'text',
      content: `## Element Types

The new structure supports several element types:

1. **Text** - For general explanations and content
2. **Example** - For showing sentences with translations and breakdowns
3. **Note** - For highlighting important information
4. **Explanation** - For detailed explanations of specific aspects`
    },
    {
      type: 'explanation',
      title: 'How Elements Work',
      content: `Each element is an object with a \`type\` property and type-specific properties:

* Text elements have a \`content\` property with Markdown text
* Example elements have \`maori\`, \`english\`, \`explanation\`, and optional \`breakdown\`
* Note elements have a \`content\` property for the note text
* Explanation elements have \`content\` and optional \`title\` properties`
    },
    {
      type: 'example',
      maori: 'He tauira tēnei.',
      english: 'This is an example.',
      explanation: 'A simple example showing that multiple examples can be placed anywhere in the content.'
    },
    {
      type: 'text',
      content: `## Migration Process

Existing grammar terms can be converted to this new format using the migration tool. The tool will:

1. Convert the \`longDefinition\` field to a text element
2. Convert each example in the \`examples\` array to an example element
3. Preserve all other properties like \`relatedTerms\`, \`shortDefinition\`, etc.`
    }
  ],
  
  relatedTerms: []
};