# MarkdownWithGlossary Implementation

## Overview

The `MarkdownWithGlossary` component provides a way to render Markdown content with special support for glossary term references and vocabulary list links. This document explains the new implementation that uses a more React-friendly approach.

## Key Improvements

The new implementation offers several advantages over the previous version:

1. **React-friendly approach**: Uses React's component-based rendering model instead of direct DOM manipulation
2. **Reduced complexity**: Simplifies the code by leveraging the react-markdown library's plugin system
3. **Better maintainability**: Removes error-prone DOM traversal and manipulation
4. **Improved performance**: Eliminates potential memory leaks from event listeners not being properly cleaned up
5. **Consistent styling**: Ensures consistent styling through React's component model

## Implementation Details

### Custom Link Syntax

The application supports two custom link formats in Markdown content:

1. **Glossary terms**: `[[ref|display text|term-id]]`
2. **Vocabulary lists**: `[[vocab|display text|list-id]]`

### Processing Approach

The new implementation uses a two-step process:

1. **Pre-processing**: Transform custom link syntax into standard Markdown links with special attributes
   ```javascript
   // From: [[ref|term name|term-id]]
   // To: [term name](#ref:term-id)
   ```

2. **Custom renderer**: Use react-markdown's component override to render these special links as interactive buttons

### Navigation Handling

The component handles two types of navigation differently:

1. **Glossary terms**: Opens the glossary sidebar without navigating away from the current page
2. **Vocabulary lists**: Uses React Router's `useNavigate` hook to navigate to the vocabulary list page

This ensures a consistent user experience while maintaining the single-page application architecture.

### Code Structure

The component consists of:

1. **Pre-processor function**: `processCustomLinks()` transforms custom link syntax
2. **Custom link renderer**: `CustomLink` component renders special links as buttons
3. **Table styles**: Properly formatted tables with responsive design

## Testing

A test component (`MarkdownWithGlossaryTest.js`) is available at the route `/debug/markdown-test` to verify the implementation works correctly. It includes examples of:

- Glossary term references
- Vocabulary list links
- Tables with embedded links
- Code blocks
- Blockquotes
- Lists

## Future Improvements

Potential future enhancements include:

1. **CSS Modules**: Move all styles to CSS modules instead of global styles
2. **Custom Markdown Plugin**: Create a proper remark plugin for the custom link syntax
3. **Schema Validation**: Add runtime validation of glossary terms and vocabulary list references
4. **Content Preview**: Add ability to preview content with glossary terms highlighted
5. **Accessibility Improvements**: Ensure all interactive elements meet WAI-ARIA standards

## Migration Notes

The new implementation should be a drop-in replacement for the existing component, with no changes required to the content format. Any lessons, exercises, or glossary terms using the `[[ref|term|id]]` or `[[vocab|term|id]]` syntax will continue to work.