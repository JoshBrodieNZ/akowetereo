/* eslint-disable import/no-anonymous-default-export */
// Verbs (Tūmahi) glossary term
export default {
  id: 'tumahi',
  term: 'Verbs',
  maoriTerm: 'Tūmahi',
  shortDefinition: 'Words that describe actions, occurrences, or states of being.',
  parentTerm: 'tumu',
  isParent: true,
  childTerms: [
    'tumahi-whiti',
    'tumahi-poro',
    'tumahi-ahua',
    'tumahi-oti',
    'verb-classification'
  ],
  hierarchyLevel: 2,
  breadcrumbPath: [
    'tumu'
  ],
  categoryInfo: 'Part of the Base Words (Tumu) series',
  categoryTitle: 'Types of Verbs',
  longDefinition: `
Tūmahi (verbs) are a fundamental type of [[ref|tumu|tumu]] (base word) in te reo Māori that express actions, occurrences, or states of being. Also known as "kupumahi," they form the core of verbal phrases and sentences.

A key characteristic of te reo Māori verbs is that, unlike English verbs, they do not change form to indicate tense, person, or number. Instead, [[ref|pūmahi|pumahi]] (verbal particles) such as "ka," "kua," "i," "e...ana," and "kei te" are used before the verb to indicate when and how the action takes place.

Te reo Māori verbs are classified into several important categories ([[ref|see Verb Classification for detailed information|verb-classification]]):

1. **[[ref|Tūmahi Whiti (Transitive Verbs)|tumahi-whiti]]**
    - Describe actions that directly affect another person or thing
    - Take a direct object (often marked with "i")
    - Can be used in passive voice with special suffixes
    - Examples: tapahi (cut), whakapaipai (decorate), patu (hit)

2. **[[ref|Tūmahi Poro (Intransitive Verbs)|tumahi-poro]]**
    - Describe actions that don't require a direct object
    - The action can be completed with only one participant
    - Examples: moe (sleep), hīkoi (walk), takoto (lie down)

3. **[[ref|Tūmahi Āhua (Stative Verbs)|tumahi-ahua]]**
    - Describe emotions or attributes of people or things
    - Examples: pōuri (sad), riri (angry), pūhaehae (jealous)

4. **[[ref|Tūmahi Oti (Neuter Verbs)|tumahi-oti]]**
    - Describe the completion of an action or a state of being
    - Examples: mate (die/dead), pau (be consumed), pakaru (broken)

Understanding the different classes of verbs is essential for forming grammatically 
correct sentences and for using appropriate verbal particles and constructions.
  `,
  examples: [
    {
      maori: 'Kei te kai a Mere i te āporo.',
      english: 'Mary is eating the apple.',
      explanation: 'The verb "kai" (eat) is a tūmahi whiti (transitive verb) with "i te āporo" as its direct object.'
    },
    {
      maori: 'Kei te moe te pēpi.',
      english: 'The baby is sleeping.',
      explanation: 'The verb "moe" (sleep) is a tūmahi poro (intransitive verb) that does not require a direct object.'
    },
    {
      maori: 'Kei te pōuri a Tama.',
      english: 'Tama is sad.',
      explanation: 'The verb "pōuri" (sad) is a tūmahi āhua (stative verb) describing an emotional state.'
    },
    {
      maori: 'Kua pakaru te wini.',
      english: 'The window is broken.',
      explanation: 'The verb "pakaru" (broken) is a tūmahi oti (neuter verb) describing a state resulting from a completed action.'
    }
  ],
  relatedTerms: [
    'tumu',
    'pumahi',
    'verb-classification'
  ],
  validated: true
};