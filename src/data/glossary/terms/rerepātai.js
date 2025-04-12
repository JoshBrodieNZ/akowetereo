/* eslint-disable import/no-anonymous-default-export */
// Interrogative Sentences glossary term
export default {
  id: 'rerepatai',
  term: 'Interrogative Sentences',
  maoriTerm: 'Rerepātai',
  shortDefinition: 'Sentences that ask questions in order to obtain information, confirmation, or clarification.',
  // This is a child term of rerenga
  parentTerm: 'rerenga',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'rerenga'],
  categoryInfo: 'Part of the Sentences (Rerenga) series',
  longDefinition: `
    Rerepātai (interrogative sentences) are sentences in te reo Māori that ask questions 
    to obtain information, confirmation, or clarification. There are several types of 
    question sentences in te reo Māori, each with specific structures and functions.
    
    ## Types of Questions
    
    1. **Pātai Āe-Kāo (Yes/No Questions)**
       - Also called pātai kati (closed questions)
       - Can be answered with "āe" (yes) or "kāore" (no)
       - Often formed by using the same structure as statements, but with rising intonation
       - Example: "Kei te hiakai koe?" (Are you hungry?)
       - Negated yes/no questions often use "kāore": "Kāore koe e haere ana ki te kura?" 
         (Aren't you going to school?)
    
    2. **Pātai Tūpātai (Information Questions)**
       - Use interrogative words (tūpātai) such as:
         - "aha" (what)
         - "wai" (who)
         - "hea" (where)
         - "āhea" (when - future)
         - "nāhea" (when - past)
         - "pēhea" (how)
         - "hia" (how many)
         - "tehea/ēhea" (which)
       - Example: "Ko wai tō ingoa?" (What is your name?)
       - Example: "Kei hea tō pōtae?" (Where is your hat?)
    
    3. **Pātai Kōwhiri (Alternative/Choice Questions)**
       - Present two or more alternatives, often using "rānei" (or)
       - Example: "Ka haere koe mā runga pahi, mā runga waka rānei?" 
         (Will you go by bus or by car?)
    
    ## Question Formation Techniques
    
    1. **Intonation**
       - Regular statements can become questions by using rising intonation
       - Example: "Kei te pai koe?" (Are you well?)
    
    2. **Question Particles/Words**
       - Use of specific interrogative words/particles
       - Many form set patterns with prepositions:
         - "i hea" (where - past location)
         - "kei hea" (where - present location)
         - "ki hea" (where to)
         - "nō hea" (where from - origin)
    
    3. **Structural Changes**
       - Some question types involve changes to normal sentence structure
       - "Ko" is often used in identification questions: "Ko wai tēnā?" (Who is that?)
    
    4. **Negation in Questions**
       - "Kāore" combined with appropriate verbal particles
       - Example: "Kāore anō koe kia kite i te kaiako?" 
         (Haven't you seen the teacher yet?)
    
    Interrogative sentences are essential for interactive communication, allowing 
    speakers to gather information, seek clarification, make requests, or confirm 
    understanding in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei hea tō pōtae?',
      english: 'Where is your hat?',
      explanation: 'Information question using the interrogative "hea" (where) with the present location marker "kei".'
    },
    {
      maori: 'Kei te haere koe ki te hui āpōpō?',
      english: 'Are you going to the meeting tomorrow?',
      explanation: 'Yes/no question formed with a regular sentence structure but understood as a question through context or intonation.'
    },
    {
      maori: 'Ko wai tō ingoa?',
      english: 'What is your name?',
      explanation: 'Information question using "ko wai" (who) in an identification structure.'
    },
    {
      maori: 'E hia ngā tamariki i te kura?',
      english: 'How many children are at school?',
      explanation: 'Information question using "e hia" (how many) to ask about quantity.'
    },
    {
      maori: 'Ka haere koe mā runga pahi, mā runga waka rānei?',
      english: 'Will you go by bus or by car?',
      explanation: 'Alternative question using "rānei" (or) to present choices.'
    },
    {
      maori: 'Kāore anō koe kia kite i a Mere?',
      english: 'Haven\'t you seen Mary yet?',
      explanation: 'Negative question using "kāore anō...kia" indicating an expected but not yet realized action.'
    }
  ],
  relatedTerms: ['rerenga', 'tupatai', 'rerewhakahau']
};