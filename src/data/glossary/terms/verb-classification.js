/* eslint-disable import/no-anonymous-default-export */
// Verb Classification (Whakarōpū Tūmahi) glossary term
export default {
  id: 'verb-classification',
  validated: true,
  term: 'Verb Classification',
  maoriTerm: null,
  shortDefinition: 'The categorization of te reo Māori verbs into different classes based on their grammatical behavior.',
  hierarchyLevel: 3,
  parentTermId: 'tumahi',
  categoryInfo: 'Part of the series on Verbs (Tūmahi)',
  longDefinition: `
    ## About Classes of Verb 

    Te reo Māori verbs are categorized into several distinct classes based on their grammatical behavior. 

    There are a number of verbs which behave very similarly for many purposes, but with subtle 
    differences in how they work from a technical  perspective. Some linguists have considered 
    statives, neuter verbs and adjectives to all be one class of word. Others break them out into 
    complex subgroups.

    For ease of reference, verbs are typically grouped into three classes based on example words 
    that belong to each class: the "mutu" class, the "haere" class and the "ora" class. These have 
    been labeled differently by linguists over time.

    ### Historical Terminology Evolution

    This table shows how different linguists and scholars have categorized these three verb classes 
    over time:

    | | mutu | haere | ora |
    |---|---|---|---|
    | **Maunsell (1842)** *(considered this grouping tentative)* | neuter (the term at the time for what we now call intransitive) | neuter (the term at the time for what we now call intransitive) | neuter (the term at the time for what we now call intransitive) |
    | **Williams (1862)** | participles (but observed they behave like neuter [intransitive] verbs) | intransitive (first establishing a distinction between neuter and intransitive) | adjectives (but observed they behave like neuter [intransitive] verbs) |
    | **Biggs (1969)** | stative (this label introduced to describe verbs that don't take the passive ending) | universals | stative (this label introduced to describe verbs that don't take the passive ending) |
    | **Hohepa (1969)** | stative verbs | not mentioned | stative adjectives |
    | **Hooper (1982)** *[convention adopted by Bauer 1997]* | neuter verb | action intransitives | state intransitives |
    | **Harlow (2001)** | neuter verbs (often called statives) | intransitive | adjectives |
    | **Jacob (2015)** <br> *He Iti Kahurangi* | tūmahi oti (neuter verbs) [Jacob gives "pakaru", "pau" and "mahue" as examples which other texts pair with "mutu" class verbs] | tūmahi poro | split into tūmahi āhua (statives) [which is referred to as a type of tūmahi poro] and tūāhua (adjectives) based on whether they pair with a verbal particle or a noun |

    ### Modern Classification

    In contemporary te reo Māori teaching, and in these notes these verbs are classified as:

    1. **[[ref|Tūmahi Oti (Neuter Verbs)|tumahi-oti]]** - The "mutu" class 
    2. **[[ref|Tūmahi Poro (Intransitive Verbs)|tumahi-poro]]** - The "haere" class
    3. **[[ref|Tūmahi Āhua (Stative Verbs)|tumahi-ahua]]** - The "ora" class
    
    **[[ref|Tūāhua|tuahua]]** (Adjectives) are split out from Tūmahi Āhua based on whether the word pairs with a verbal particle or a noun.
  `,
  examples: [
    {
      maori: 'Kua mutu te hui.',
      english: 'The meeting has finished.',
      explanation: 'Uses "mutu" which is a tūmahi oti (neuter verb) describing a completed state.'
    },
    {
      maori: 'Kei te haere rātou ki te kura.',
      english: 'They are going to school.',
      explanation: 'Uses "haere" which is a tūmahi poro (intransitive verb) describing motion without affecting an object.'
    },
    {
      maori: 'Kei te ora tonu ia.',
      english: 'She is still well/alive.',
      explanation: 'Uses "ora" which is a tūmahi āhua (stative verb) describing a state of being.'
    }
  ],
  relatedTerms: [
    'tumahi',
    'tumahi-whiti',
    'tumahi-poro',
    'tumahi-ahua',
    'tumahi-oti'
  ],
  parentTerm: 'tumahi',
  breadcrumbPath: [
    'tumu',
    'tumahi'
  ]
};