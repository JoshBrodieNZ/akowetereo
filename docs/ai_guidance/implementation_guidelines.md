# AI Implementation Guidelines

This document provides guidelines for AI agents when implementing solutions in this codebase.

## Approach to Code Changes

### 1. Always Ask Before Implementing Radical Changes

When considering a significant code change that:
- Changes fundamental architectural patterns
- Introduces new dependencies
- Refactors large portions of code
- Bypasses established patterns (like React's controlled components)
- Significantly alters user experience

**Always ask for explicit approval before implementing.**

### 2. Present Options With Trade-offs

When multiple implementation strategies exist:
- Document each approach
- List pros and cons of each option
- Include both conservative and more aggressive approaches
- Make a specific recommendation with rationale
- Wait for a decision before proceeding

### 3. Incremental vs. Radical Approaches

**Prefer incremental approaches:**
- Start with minimal changes that respect existing patterns
- Test and validate before suggesting more invasive solutions
- Extend existing patterns rather than replacing them

**When suggesting radical approaches:**
- Explain why incremental approaches are insufficient
- Detail both the benefits and risks
- Provide a rollback plan
- Ask explicitly whether to proceed

### 4. Documentation Is Essential

All non-trivial changes should:
- Be documented in the appropriate task file
- Include both implemented solutions and alternatives considered
- Document any patterns introduced for future reference

## Examples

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

## Decision Process

1. Analyze the problem thoroughly
2. Document multiple possible solutions
3. For minor changes within established patterns:
   - Implement the best solution
   - Document alternatives considered
4. For significant/radical changes:
   - Present options
   - Explicitly ask for a decision
   - Only implement after receiving clear approval

Following these guidelines will ensure that code changes remain predictable, maintainable, and aligned with project expectations.