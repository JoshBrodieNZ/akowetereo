# AI Implementation Guidelines

This document provides detailed guidelines for AI agents when implementing solutions in this codebase.

## Core Implementation Principles

### 1. Research and Analysis First

Before proposing or implementing changes:
- Thoroughly review existing documentation
- Analyze current code patterns and architecture
- Understand the specific requirements and context
- Identify potential impacts on other components

### 2. Design Before Implementation

- Create a clear plan for implementation
- Identify affected components and data flows
- Consider edge cases and potential issues
- Think through user experience implications

### 3. Seek Approval for Significant Changes

Always request explicit approval before implementing changes that:
- Alter fundamental architectural patterns
- Introduce new dependencies
- Refactor large portions of code
- Significantly change user experience
- Replace established patterns

### 4. Document Everything

All non-trivial changes should be documented with:
- Problem statement and requirements
- Implemented solution details
- Alternatives considered
- Rationale for design decisions
- Future extension points

## Decision-Making Framework

### Present Options with Trade-offs

When multiple implementation strategies exist:
- Document each approach clearly
- List specific pros and cons of each option
- Include both conservative and more ambitious approaches
- Make a specific recommendation with rationale
- Wait for decision before proceeding with implementation

### Incremental vs. Radical Approaches

**Prefer incremental approaches:**
- Start with minimal changes that respect existing patterns
- Test and validate before suggesting more invasive solutions
- Extend existing patterns rather than replacing them

**When suggesting radical approaches:**
- Explain why incremental approaches are insufficient
- Detail both the benefits and risks
- Provide a rollback plan
- Ask explicitly whether to proceed

## Implementation Examples

### Conservative Approach Example:
```javascript
// Adding a feature to an existing pattern
function enhanceExistingComponent(props) {
  // Add new functionality while preserving existing behavior
  const enhancedProps = {
    ...props,
    newFeature: implementNewFeature(props)
  };
  
  return <ExistingComponent {...enhancedProps} />;
}
```

### Radical Approach Example (requires approval):
```javascript
// Completely changing a core pattern
// NOTE: This would require explicit approval before implementation
function replaceExistingPattern(props) {
  // Abandon existing controlled component pattern
  // Implement direct DOM manipulation approach
  return <NewComponentWithDifferentParadigm {...props} />;
}
```

## Package Management Best Practices

Always favor using existing, well-maintained packages instead of implementing complex custom solutions, especially for:
- Text parsing
- Data transformations
- Specialized functionality

### Package Selection Guidelines

1. **Identify Existing Solutions**:
   - Before implementing custom code, check for existing packages
   - Look for well-maintained packages with good documentation and community support

2. **Package Recommendation Format**:
   - Clearly state which package solves the problem
   - Explain why it's better than a custom solution
   - Update package.json and instruct on installation

3. **Avoid Reinventing the Wheel**:
   - Don't create custom implementations of:
     - Text parsing/regex-based parsers when standard parsers exist
     - Data format conversions (like HTML to Markdown)
     - Complex algorithms with established solutions

### Example: Using a Package vs. Custom Implementation

❌ **Avoid custom regex-based parsing**:
```javascript
// DON'T implement complex regex parsing
function htmlToMarkdown(html) {
  return html
    .replace(/<h1>([\s\S]*?)<\/h1>/g, '# $1\n')
    .replace(/<p>([\s\S]*?)<\/p>/g, '$1\n\n')
    // Many more error-prone regex replacements
}
```

✅ **DO use an existing package**:
```javascript
// Update package.json to include: "html-to-markdown": "^1.0.0"
// Then tell user: "Please run 'npm install' to add the html-to-markdown package"

import { convert } from 'html-to-markdown';

function processContent(html) {
  return convert(html, { /* options */ });
}
```

## Implementation Process

1. Analyze requirements and current codebase
2. Document proposed approach(es)
3. For minor changes within established patterns:
   - Implement the best solution
   - Document alternatives considered
4. For significant/radical changes:
   - Present options with trade-offs
   - Explicitly ask for a decision
   - Only implement after receiving clear approval
5. Test thoroughly
6. Update documentation

## Repository Limitations

Remember these important constraints when implementing solutions:

- **Local-only Repository**: This is a fully local Git repository without an upstream remote
- **No Git Merge Capability**: AI agents cannot perform git merge operations
- **Remote Code Execution**: The `execute_code_via_gemini` function runs code in a remote environment, not locally
- **Branch Management**: Users need to manually merge branches in their local environment

Following these guidelines will ensure that code changes remain predictable, maintainable, and aligned with project expectations.