// Tūāhua (Adjectives) glossary term
export default {
  id: 'tuahua',
  term: 'Adjectives',
  maoriTerm: 'Tūāhua',
  // Child of tumu
  parentTerm: 'tumu',
  hierarchyLevel: 2,
  breadcrumbPath: ['tumu'],
  categoryInfo: 'Part of the Base Words (Tumu) series',
  shortDefinition: 'Words that describe or modify nouns, indicating qualities or attributes.',
  longDefinition: `
    Tūāhua (adjectives) are a category of tumu (base words) in te reo Māori that describe 
    the qualities, attributes, or characteristics of nouns. They help to provide more detailed 
    information about people, places, objects, or concepts.
    
    One important distinction between te reo Māori and English is that many qualities that 
    would be expressed as adjectives in English are expressed as stative verbs (tūmahi āhua) 
    in te reo Māori. However, there are still words that function primarily as adjectives.
    
    Te reo Māori adjectives have several characteristics:
    
    1. **Position in sentences** - Unlike English adjectives that typically come before the noun, 
       te reo Māori adjectives usually follow the noun they modify:
       - "te whare nui" (the big house) - not "te nui whare"
       - "he tangata pai" (a good person) - not "he pai tangata"
    
    2. **No agreement** - Adjectives do not change form to agree with the noun they modify in 
       number, gender, or other aspects.
    
    3. **Multiple adjectives** - When multiple adjectives modify a noun, they are simply listed 
       in sequence after the noun:
       - "te whare nui ātaahua" (the big beautiful house)
    
    4. **Intensifiers** - Adjectives can be intensified with words like "tino" (very) or "āhua" 
       (somewhat):
       - "he tangata tino pai" (a very good person)
       - "he pukapuka āhua nui" (a somewhat big book)
    
    5. **Comparative and superlative forms** - These are formed by using "ake" (more) and 
       "rawa" (most):
       - "he nui ake" (bigger)
       - "he nui rawa" (biggest)
    
    Common adjectives in te reo Māori include:
    - pai (good)
    - kino (bad)
    - nui (big)
    - iti (small)
    - ātaahua (beautiful)
    - kākāriki (green)
    - whero (red)
    - roa (long)
    - poto (short)
    
    Understanding adjectives and their proper placement is essential for creating descriptive 
    and precise sentences in te reo Māori.
  `,
  examples: [
    {
      maori: 'Kei te mau ia i te koti whero.',
      english: 'She is wearing a red coat.',
      explanation: 'The adjective "whero" (red) follows the noun "koti" (coat) it modifies.'
    },
    {
      maori: 'He tangata pai, he tangata manaaki.',
      english: 'A good person is a caring person.',
      explanation: 'The adjectives "pai" (good) and "manaaki" (caring) each follow the noun "tangata" (person).'
    },
    {
      maori: 'E hiahia ana au ki te hoko i te waka hou, nui.',
      english: 'I want to buy a new, big car.',
      explanation: 'The adjectives "hou" (new) and "nui" (big) appear in sequence after the noun "waka" (car).'
    },
    {
      maori: 'He tino ātaahua tēnei whare.',
      english: 'This house is very beautiful.',
      explanation: 'The intensifier "tino" (very) precedes the adjective "ātaahua" (beautiful).'
    }
  ],
  relatedTerms: ['tumahi-ahua', 'kianga-tuahua']
};