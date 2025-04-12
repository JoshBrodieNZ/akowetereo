/* eslint-disable import/no-anonymous-default-export */
// Rerenga (Sentences) glossary term
export default {
  id: 'rerenga',
  term: 'Sentences',
  maoriTerm: 'Rerenga',
  shortDefinition: 'Complete grammatical units of speech or writing in te reo Māori, typically containing a predicate and a subject.',
  // This is a child term of sentence-structure and parent to sentence types
  parentTerm: 'sentence-structure',
  hierarchyLevel: 2,
  breadcrumbPath: ['sentence-structure'],
  categoryInfo: 'Part of the Sentence Structure (Hanganga Rerenga) series',
  // This term is also a parent
  isParent: true,
  childTerms: ['reremama', 'rerepuhui', 'reremahi', 'rerehaoho', 'rerehanga', 'rerepatai', 'rerewhakahau', 'verbal-sentence', 'nominal-sentence'],
  categoryTitle: 'Types of Sentences',
  longDefinition: `
    Rerenga (sentences) are complete units of speech or writing in te reo Māori that express a coherent thought. They typically consist of at least one clause (aho) that contains a predicate and a subject, though some types of sentences may omit one of these elements.
    
    Te reo Māori sentences follow a Verb-Subject-Object (VSO) word order, in contrast to English 
    which follows a Subject-Verb-Object (SVO) pattern. For example, where English says "Mary ate 
    the apple," te reo Māori says "I kai a Mere i te āporo" (literally "Ate Mary the apple").
    
    There are several important types of sentences in te reo Māori:
    
    1. **Reremāmā (Simple Sentences)**
       - Contain a single clause
       - Example: "Ka kai au i te hamupeka" (I will eat the hamburger)
    
    2. **Rerepūhui (Compound/Complex Sentences)**
       - Contain two or more clauses
       - Example: "Kia oti te mahi, ka hoki tātou" (When the work is done, we will go home)
    
    3. **Reremahi (Verbal Sentences)**
       - Contain verbs and typically express actions
       - Example: "Kei te tuhi ia" (He/she is writing)
    
    4. **Rerehāoho (Active Sentences)**
       - Focus on the agent performing the action
       - Example: "E kai ana au i te hamupeka" (I am eating a hamburger)
    
    5. **Rerehāngū (Passive Sentences)**
       - Focus on the patient receiving the action
       - Example: "Ka kainga te hamupeka e au" (The hamburger will be eaten by me)
    
    6. **Rerepātai (Interrogative Sentences)**
       - Ask questions
       - Example: "Kei hea te pukapuka?" (Where is the book?)
    
    7. **Rerewhakahau (Command Sentences)**
       - Give directions or instructions
       - Example: "Haere ki te whare" (Go to the house)
    
    Te reo Māori also has several important sentence structures not directly equivalent to English:
    
    - **'Ko' Sentences** - Express identity: "Ko Hemi ahau" (I am James)
    - **'He' Sentences** - Express classification: "He nēhi ia" (She is a nurse)
    - **'Kei' Sentences** - Express location: "Kei te kura ia" (She is at school)
    - **Possessive Sentences** - Express ownership: "Nō Mere te pukapuka" (The book belongs to Mary)
    
    Understanding these different sentence types and structures is essential for effective 
    communication in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te kai a Mere i te āporo.',
      english: 'Mary is eating the apple.',
      explanation: 'A verbal sentence (reremahi) in the active voice following the Verb-Subject-Object order: "kei te kai" (is eating) + "a Mere" (Mary) + "i te āporo" (the apple).'
    },
    {
      maori: 'I kainga te āporo e Mere.',
      english: 'The apple was eaten by Mary.',
      explanation: 'A passive sentence (rerehāngū) where focus shifts to the patient ("te āporo") with the agent marked by "e".'
    },
    {
      maori: 'Ko wai tō ingoa?',
      english: 'What is your name?',
      explanation: 'An interrogative sentence (rerepātai) using the "ko" structure with the question word "wai" (who).'
    },
    {
      maori: 'He kaiako a Hone, he tauira a Mere.',
      english: 'John is a teacher, Mary is a student.',
      explanation: 'A compound sentence (rerepūhui) containing two "he" classification sentences joined together.'
    },
    {
      maori: 'Haere ki te moe!',
      english: 'Go to sleep!',
      explanation: 'A command sentence (rerewhakahau) giving an instruction.'
    }
  ],
  relatedTerms: ['aho', 'kianga', 'rerehaoho', 'rerehanga', 'rerepātai', 'rerewhakahau']
};