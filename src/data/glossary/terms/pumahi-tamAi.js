// Pūmahi TAM + ai (TAM Particles with ai) glossary term
export default {
  id: 'pumahi-tamAi',
  term: 'TAM Particles with ai',
  maoriTerm: 'Pūmahi TAM me ai',
  shortDefinition: 'Verbal particles that mark tense, aspect, and mood, often working together with the particle "ai".',
  // This is a child term of pumahi
  parentTerm: 'pumahi',
  hierarchyLevel: 3,
  breadcrumbPath: ['punga', 'pumahi'],
  categoryInfo: 'Part of the Verbal Particles (Pūmahi) series',
  longDefinition: `
    Pūmahi TAM (Tense-Aspect-Mood particles) are a critical subcategory of verbal particles in te reo 
    Māori that specify when an action occurs (tense), how it unfolds over time (aspect), and the 
    speaker's attitude toward the action (mood). These particles often work in conjunction with the 
    versatile particle "ai," which serves multiple grammatical functions.
    
    The main TAM particles include:
    
    1. **I** - Past Tense
       - Indicates actions that occurred in the past and are now complete
       - Example: "I haere au" - "I went"
       - Used to establish past time reference at the beginning of a narrative
    
    2. **I te** - Past Continuous
       - Indicates actions that were ongoing in the past
       - Example: "I te kai au" - "I was eating"
       - Focuses on the process rather than completion
    
    3. **Kei te** - Present Continuous
       - Indicates actions happening at the present moment
       - Example: "Kei te mahi au" - "I am working"
       - Often ambiguous with the locative construction "kei te + noun"
    
    4. **E...ana** - General Continuous
       - Indicates ongoing actions without specific time reference
       - Example: "E mahi ana au" - "I am/was working"
       - More general than "kei te" or "i te"
    
    5. **Kua** - Perfect Aspect
       - Indicates completed actions with current relevance
       - Example: "Kua tae mai ia" - "He/she has arrived"
       - Emphasizes the resulting state rather than the action itself
    
    6. **Ka** - Inceptive/Narrative
       - Introduces new actions in a sequence
       - Often indicates future in isolation, but follows established time references
       - Example: "Ka haere au" - "I will go/I go"
       - Used for habitual actions or general truths
    
    7. **E** (+ future marker)
       - Future tense
       - Example: "E haere au āpōpō" - "I will go tomorrow"
       - Often used in subordinate clauses
    
    The particle "ai" often works alongside TAM particles and serves several functions:
    
    1. **Anaphoric ai** - Refers back to a previously mentioned reason, time, or place
       - Example: "I haere au ki te tāone i te Rātapu. I hoko ai au i te kākahu." 
         ("I went to town on Sunday. (That's when/where) I bought the clothes.")
    
    2. **Habitual ai** - Indicates regularly occurring actions
       - Example: "Ka haere au ki te kura ia rā, ka ako ai i te reo Māori."
         ("I go to school every day, (and there) I learn te reo Māori.")
    
    3. **Resultative ai** - Indicates an action that results from another
       - Example: "I whiti te rā, ka mahana ai te whenua."
         ("The sun shone, (as a result) the land became warm.")
    
    4. **Locative ai** - Indicates the place where an action occurs
       - Example: "Ko te whare tēnei i noho ai mātou."
         ("This is the house (where) we lived.")
    
    The interplay between TAM particles and "ai" creates a sophisticated system for expressing 
    temporal and logical relationships in te reo Māori, allowing speakers to precisely communicate 
    when and how actions occur and their relationships to other actions or states.
  `,
  examples: [
    {
      maori: 'I ako au i te reo Māori i te kura. I reira i tūtaki ai au ki tōku hoa.',
      english: 'I learned te reo Māori at school. That\'s where I met my friend.',
      explanation: 'The "ai" in the second sentence refers back to "te kura" (the school) mentioned in the first sentence.'
    },
    {
      maori: 'Ko te whare tēnei i noho ai mātou i tērā tau.',
      english: 'This is the house where we lived last year.',
      explanation: 'The "ai" indicates that "te whare" (the house) is the location of the action "noho" (live).'
    },
    {
      maori: 'Ka haere au ki te mahi, ka whakareri ai i te kai.',
      english: 'I go to work, then I prepare food.',
      explanation: 'The "ai" indicates a sequence of habitual actions.'
    },
    {
      maori: 'I hinga ia, i whara ai tōna ringaringa.',
      english: 'He fell, (as a result) his arm was injured.',
      explanation: 'The "ai" indicates that the injury was a result of the fall.'
    },
    {
      maori: 'Kua reri te kai, kua taea ai e tātou te kai.',
      english: 'The food is ready, (therefore) we can eat.',
      explanation: 'The "ai" indicates that being able to eat is a result of the food being ready.'
    }
  ],
  relatedTerms: ['tumahi', 'kianga-tumahi']
};