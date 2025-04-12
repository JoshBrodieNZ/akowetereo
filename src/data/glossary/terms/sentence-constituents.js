/* eslint-disable import/no-anonymous-default-export */
// Sentence Constituents glossary term
export default {
  id: 'sentence-constituents',
  term: 'Sentence Constituents',
  maoriTerm: '',
  shortDefinition: 'The hierarchical structure of language units that make up sentences in te reo Māori.',
  validated: true,
  elements: [
    {
      type: 'text',
      content: `In te reo Māori, sentences are constructed from hierarchical components, each building uponthe smaller units to create complete thoughts. From smallest to largest, these components are:

## Hierarchy of Sentence Components

1. **Kupu (Words)** - The smallest independent units of meaning - Includes tumu (base words) and punga (particles) - Examples: kai (eat), te (the), moana (ocean)

2. **[[ref|Kīanga|kianga]] (Phrases)** - Groups of related words that function as a unit but don't contain both a subject and predicate - Examples: "te whare" (the house), "kei te kai" (is eating)

3. **[[ref|Aho|aho]] (Clauses)** - Units containing a predicate and typically a subject - Can be aho motuhake (main clauses) or aho whakawhirinaki (subordinate clauses) - Example: "Kei te kai a Mere" (Mary is eating)

4. **[[ref|Rerenga|rerenga]] (Sentences)** - Complete thoughts expressed through one or more clauses - Example: "Kei te kai a Mere i te āporo" (Mary is eating the apple)

## Understanding with an Example

Consider the sentence: "Ka tae ake ki te moana, ka kuhu tonu atu rātou ki te wai."(When they arrived at the ocean, they immediately went into the water.)

This sentence is included as an example below with a detailed breakdown you can explore using the sentence analyzer.

Understanding this hierarchical structure is essential for analyzing and constructinggrammatically correct sentences in te reo Māori.`
    },
    {
      type: 'example',
      maori: 'Ka tae ake ki te moana, ka kuhu tonu atu rātou ki te wai.',
      english: 'When they arrived at the ocean, they immediately went into the water.',
      explanation: 'A complex sentence with two clauses showing hierarchical constituent structure.',
      breakdown: {
        sentence: [
          {
            text: 'Ka tae ake ki te moana, ka kuhu tonu atu rātou ki te wai.',
            explanation: 'This is a complex sentence (rerenga) containing two clauses linked in a temporal sequence.',
            translation: 'When they arrived at the ocean, they immediately went into the water.'
          }
        ],
        clause: [
          {
            text: 'Ka tae ake ki te moana',
            explanation: 'This is a subordinate clause (aho whakawhirinaki) describing when the action in the main clause occurred.',
            translation: 'When they arrived at the ocean'
          },
          {
            text: 'ka kuhu tonu atu rātou ki te wai',
            explanation: 'This is the main clause (aho motuhake) describing the primary action of the sentence.',
            translation: 'they immediately went into the water'
          }
        ],
        phrase: [
          {
            text: 'Ka tae ake',
            explanation: 'This is a verb phrase (kīanga tūmahi) with the tense marker "Ka" and the verb "tae" modified by the directional particle "ake".',
            translation: 'arrived',
            structure: {
              preposed: 'Ka',
              nucleus: 'tae',
              postposed: 'ake'
            }
          },
          {
            text: 'ki te moana',
            explanation: 'This is a prepositional phrase (kīanga whakaū) with the preposition "ki", the determiner "te", and the noun "moana".',
            translation: 'to the ocean',
            structure: {
              preposed: 'ki te',
              nucleus: 'moana',
              postposed: null
            }
          },
          {
            text: 'ka kuhu tonu atu',
            explanation: 'This is a verb phrase (kīanga tūmahi) with the tense marker "ka", the verb "kuhu", the intensifier "tonu", and the directional particle "atu".',
            translation: 'immediately went',
            structure: {
              preposed: 'ka',
              nucleus: 'kuhu',
              postposed: 'tonu atu'
            }
          },
          {
            text: 'rātou',
            explanation: 'This is a pronoun phrase (kīanga tūingoa) with just the pronoun "rātou".',
            translation: 'they',
            structure: {
              preposed: null,
              nucleus: 'rātou',
              postposed: null
            }
          },
          {
            text: 'ki te wai',
            explanation: 'This is a prepositional phrase (kīanga whakaū) with the preposition "ki", the determiner "te", and the noun "wai".',
            translation: 'into the water',
            structure: {
              preposed: 'ki te',
              nucleus: 'wai',
              postposed: null
            }
          }
        ],
        word: [
          {
            text: 'Ka',
            explanation: 'This is a tense-aspect-mood marker indicating inchoative or narrative action.',
            translation: 'will/when (indicates a sequential action)'
          },
          {
            text: 'tae',
            explanation: 'This is an intransitive verb meaning "to arrive" or "to reach".',
            translation: 'arrive/reach'
          },
          {
            text: 'ake',
            explanation: 'This is a directional particle indicating movement upward or toward the speaker.',
            translation: 'up/toward speaker'
          },
          {
            text: 'ki',
            explanation: 'This is a preposition indicating movement toward or into a place.',
            translation: 'to/toward/into'
          },
          {
            text: 'te',
            explanation: 'This is the singular definite article.',
            translation: 'the'
          },
          {
            text: 'moana',
            explanation: 'This is a noun referring to the sea, ocean, or large body of water.',
            translation: 'ocean/sea'
          },
          {
            text: 'ka',
            explanation: 'This is a tense-aspect-mood marker indicating inchoative or narrative action.',
            translation: 'will/when (indicates a sequential action)'
          },
          {
            text: 'kuhu',
            explanation: 'This is an intransitive verb meaning "to enter" or "to go into".',
            translation: 'enter/go into'
          },
          {
            text: 'tonu',
            explanation: 'This is an intensifier meaning "still", "immediately", or "straight away".',
            translation: 'immediately/straight away'
          },
          {
            text: 'atu',
            explanation: 'This is a directional particle indicating movement away from the speaker.',
            translation: 'away/outward'
          },
          {
            text: 'rātou',
            explanation: 'This is a third person plural pronoun.',
            translation: 'they/them'
          },
          {
            text: 'ki',
            explanation: 'This is a preposition indicating movement toward or into a place.',
            translation: 'to/toward/into'
          },
          {
            text: 'te',
            explanation: 'This is the singular definite article.',
            translation: 'the'
          },
          {
            text: 'wai',
            explanation: 'This is a noun meaning "water".',
            translation: 'water'
          }
        ]
      }
    }
  ],
  relatedTerms: [
    'kianga',
    'aho',
    'rerenga'
  ]
};