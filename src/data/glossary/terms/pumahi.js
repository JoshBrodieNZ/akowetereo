// Pūmahi (Verbal Particles) glossary term
export default {
  id: 'pumahi',
  term: 'Verbal Particles',
  maoriTerm: 'Pūmahi',
  shortDefinition: 'Particles that precede verbs to indicate tense, aspect, and mood in te reo Māori.',
  // This is a child term of punga
  parentTerm: 'punga',
  hierarchyLevel: 2,
  breadcrumbPath: ['punga'],
  categoryInfo: 'Part of the Particles (Punga) series',
  // This term can also be a parent with further subtypes
  isParent: true,
  childTerms: ['pumahi-tamAi'],
  categoryTitle: 'Types of Verbal Particles',
  longDefinition: `
    Pūmahi (verbal particles) are a crucial type of punga (particle) in te reo Māori that provide 
    information about when and how an action takes place. They appear before verbs and indicate 
    tense (when the action occurs), aspect (how the action unfolds over time), and mood (the speaker's 
    attitude toward the action).
    
    Unlike English, where verbs change form to show tense (e.g., walk/walked/walking), te reo Māori 
    keeps the verb form consistent and uses these particles to convey grammatical information.
    
    The main verbal particles include:
    
    1. **Kei te** - Present continuous
       - Indicates an action happening right now
       - Example: "Kei te kai au" - "I am eating"
    
    2. **I te** - Past continuous
       - Indicates an action that was happening in the past
       - Example: "I te kai au" - "I was eating"
    
    3. **E ... ana** - Continuous (general)
       - Can refer to past, present, or future ongoing actions
       - Example: "E kai ana au" - "I am/was eating"
    
    4. **I** - Simple past
       - Indicates a completed action in the past
       - Example: "I kai au" - "I ate"
    
    5. **Kua** - Perfect aspect
       - Indicates a completed action with present relevance
       - Example: "Kua kai au" - "I have eaten"
    
    6. **Ka** - Inceptive/narrative
       - Introduces a new action in a narrative; often indicates future actions
       - Example: "Ka kai au" - "I will eat"
    
    Each verbal particle also has a corresponding negative form, typically using "kāore" with a 
    different particle combination:
    
    - "Kei te" → "Kāore ... i te"
    - "I" → "Kāore ... i"
    - "Kua" → "Kāore anō ... kia"
    - "Ka" → "Kāore ... e"
    
    Mastering verbal particles is essential for accurately expressing when actions occur and how 
    they unfold over time in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te tuhi a Hemi i tētahi reta.',
      english: 'James is writing a letter.',
      explanation: 'The verbal particle "kei te" indicates present continuous action (happening now).'
    },
    {
      maori: 'I haere au ki te tāone inanahi.',
      english: 'I went to town yesterday.',
      explanation: 'The verbal particle "i" indicates a completed action in the past.'
    },
    {
      maori: 'Kua mutu te hui.',
      english: 'The meeting has finished.',
      explanation: 'The verbal particle "kua" indicates a completed action with current relevance (perfect aspect).'
    },
    {
      maori: 'Ka haere mātou āpōpō.',
      english: 'We will go tomorrow.',
      explanation: 'The verbal particle "ka" indicates a future action.'
    },
    {
      maori: 'Kāore au i te hiahia ki te haere.',
      english: 'I don\'t want to go.',
      explanation: 'The negative form "kāore ... i te" negates the present continuous "kei te".'
    }
  ],
  relatedTerms: ['tumahi', 'kianga-tumahi', 'whakakahore']
};