# Further Reading Materials Feature

## Overview

The Further Reading Materials feature provides a curated list of resources to enhance the te reo Māori learning experience. These resources include books, websites, libraries, and other reference materials organized by category and tagged for easy filtering. Each resource has a brief summary on the index page and a detailed view with rich content.

## Key Components

### Data Structure

Resources are stored in a modular structure:

- **Resource Categories**: Collections of related resources (e.g., online resources, books, libraries)
- **Resource Objects**: Individual entries with the following attributes:
  - `id`: Unique identifier
  - `title`: Resource title
  - `url`: Optional external website URL
  - `imageSrc`: Optional image URL
  - `blurb`: Short description for card view
  - `description`: Full markdown content for detail view
  - `category`: Resource category
  - `tags`: Array of tags for filtering
  - `favourite`: Boolean flag to mark favourite resources

### User Interface Components

1. **ResourcesPage.js**: Main view showing all available resources with filtering options
2. **ResourceCard.js**: Card component displaying a resource summary with its blurb
3. **ResourceDetail.js**: Detailed view of a single resource with full markdown content
4. **ResourceEditor.js**: Debug tool for managing resources and generating exportable code

## User Flow

1. User navigates to "Further Reading" section from the main navigation
2. User browses resources, optionally filtering by category or using the search function
3. User clicks on "View Resource" to see the full resource details
4. On the detail page, user reads the complete content with rich markdown formatting
5. If available, user can click "Visit External Website" to access external resources

## Technical Implementation

### State Management

The resources feature uses React's Context API to manage state. Important characteristics include:

- **Source of Truth**: Resource data files in the codebase are the source of truth
- **Temporary Edits**: Changes made in the debug editor are temporary and stored only in React state
- **No Persistence**: Unlike user settings, resource edits are not saved to localStorage
- **Visual Indicators**: Temporary resources are visually flagged in the UI
- **Code Export**: For permanent changes, developers must export code and update the source files

### Modular Data Organization

Resources are organized in separate files by category:

```
src/data/resources/
├── index.js                  # Main export file combining all resources
└── lists/
    ├── online-resources.js   # Online resources list
    ├── books.js              # Book resources list
    └── [other categories]    # Additional resource categories
```

### Code Export

Unlike user-generated content, resources are not stored in localStorage. Instead, the debug editor provides code export functionality for developers to:

1. Create and edit resources in the UI
2. Generate formatted JavaScript code
3. Copy the code and update the source files

This approach ensures consistent data structure and allows for version control of resource lists.

## Adding New Resources

Developers can add new resources using two methods:

### Through the Debug Interface

1. Navigate to Debug > Resource Editor
2. Create or edit resources using the form interface
3. Export the generated code
4. Update the appropriate files in `/src/data/resources/lists/`

### Directly in the Code

1. Open the appropriate category file in `/src/data/resources/lists/`
2. Add a new resource object following the established structure:

```javascript
{
  id: 'resource-id',
  title: 'Resource Title',
  url: 'https://resource-url.com',
  imageSrc: '/path/to/image.jpg', // Optional
  description: 'Description of the resource',
  category: 'category-name',
  tags: ['tag1', 'tag2']
}
```

## Future Enhancements

Potential improvements to the Further Reading feature:

- Tracking which resources a user has visited
- User bookmarking of favourite resources
- Resource reviews or user ratings
- Integration with lesson content to suggest relevant resources
- User-contributed resources with moderation