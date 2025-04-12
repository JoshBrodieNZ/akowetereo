/* eslint-disable import/no-anonymous-default-export */
// Command Sentences glossary term
export default {
  id: 'rerewhakahau',
  term: 'Command Sentences',
  maoriTerm: 'Rerewhakahau',
  shortDefinition: 'Sentences that give directions, instructions, or orders to the listener.',
  // This is a child term of rerenga
  parentTerm: 'rerenga',
  hierarchyLevel: 3,
  breadcrumbPath: ['sentence-structure', 'rerenga'],
  categoryInfo: 'Part of the Sentences (Rerenga) series',
  longDefinition: `
    Rerewhakahau (command sentences) are sentences in te reo Māori that give directions, 
    instructions, or orders to the listener. They are used to tell someone to do something 
    and can range from strong commands to polite requests.
    
    ## Forms of Commands
    
    Te reo Māori has several ways to form commands, depending on the type of verb and 
    the level of formality or directness required:
    
    1. **Direct Imperatives with Base Verb**
       - For short, common verbs, use the base form without particles
       - Example: "Haere!" (Go!)
       - Example: "Tū!" (Stand!)
    
    2. **E + Verb**
       - For some short verbs, use "e" before the verb
       - Example: "E tū!" (Stand!)
       - Example: "E noho!" (Sit!)
    
    3. **Passive Commands (Tūhau hāngū)**
       - For transitive verbs, use the passive form
       - Often preferred for actions affecting objects
       - Example: "Whakamāramatia te tikanga!" (Explain the meaning!)
       - Example: "Tangohia ō hū!" (Take off your shoes!)
    
    4. **Me + Verb**
       - Softer, less direct commands or suggestions
       - Expresses "should" or "ought to"
       - Example: "Me haere tātou ināianei" (We should go now)
       - Example: "Me āta whakarongo koe" (You should listen carefully)
    
    5. **Kia + Verb**
       - Expresses wishes or gentle commands
       - Example: "Kia tere tō haere!" (Be quick with your going!)
       - Example: "Kia mataara!" (Be alert!)
    
    6. **Verb + ki/i phrase**
       - Commands with specific directions
       - Example: "Haere ki te kura!" (Go to school!)
       - Example: "Titiro ki tērā!" (Look at that!)
    
    ## Command Intensity and Politeness
    
    The intensity of commands can be modified in several ways:
    
    1. **Intensifiers**
       - Add words like "tino" (very) or "kia" to emphasize
       - Example: "Kia tino tere!" (Be very quick!)
    
    2. **Softeners**
       - Add words like "koa" (please) to make requests more polite
       - Example: "Āwhina mai koa" (Please help me)
    
    3. **Inclusive Commands**
       - Use "tātou" (we, including the listener) to make commands more inclusive
       - Example: "Me haere tātou" (Let's go)
    
    Understanding the different forms of commands in te reo Māori is important for 
    giving appropriate instructions in different contexts, from formal to informal, 
    and for varying degrees of urgency or politeness.
  `,
  examples: [
    {
      maori: 'Haere ki te moe!',
      english: 'Go to sleep!',
      explanation: 'Direct command using the base verb "haere" (go) with a directional phrase.'
    },
    {
      maori: 'E tū!',
      english: 'Stand up!',
      explanation: 'Command using "e" with a short verb "tū" (stand).'
    },
    {
      maori: 'Horoia ngā rīhi!',
      english: 'Wash the dishes!',
      explanation: 'Passive command using "horoia" (the passive form of "horoi" - wash).'
    },
    {
      maori: 'Me hoki koe ki te kāinga ināianei.',
      english: 'You should return home now.',
      explanation: 'Softer command using "me" to suggest what should be done rather than giving a direct order.'
    },
    {
      maori: 'Kia māhaki!',
      english: 'Be calm!',
      explanation: 'Command using "kia" with a stative verb "māhaki" (calm).'
    },
    {
      maori: 'Whakarongo mai koa.',
      english: 'Please listen.',
      explanation: 'Polite request using "koa" (please) to soften the command.'
    },
    {
      maori: 'Me haere tātou ki te tākaro.',
      english: 'Let\'s go play.',
      explanation: 'Inclusive command using "tātou" (we, including the listener) to make it a group suggestion.'
    }
  ],
  relatedTerms: ['rerenga', 'rerepātai', 'pumahi']
};