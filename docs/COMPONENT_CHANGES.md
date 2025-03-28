# Component Changes and Deprecations

This document tracks significant changes to components and deprecated files to help developers understand the evolution of the application architecture.

## Deprecated Components

### LessonList (Deprecated)

**Status**: Moved to archive in `/src/components/lessons/archive/`

**Replacement**: `StreamLessonList`

**Reason for Change**: The original `LessonList` component displayed lessons in a flat grid layout. The application has migrated to a stream-based hierarchical organization for lessons, which better supports the learning progression and level-based structure.

**When Changed**: This change was implemented as part of the stream-based learning progression update.

## Major Component Updates

### StreamLessonList

The `StreamLessonList` component replaced `LessonList` as the main lesson display component:

- Organizes lessons into expandable/collapsible streams
- Shows progress for each stream
- Supports locked/unlocked states for stream-based progression
- Provides a more hierarchical organization of content

### End-of-Lesson Modal

Enhanced to show:
- The name of the next lesson
- Stream completion status
- Related lessons

## Components with UI Updates

- **Lesson cards**: Enhanced to make the entire card clickable for better UX
- **Grammar Reference**: Updated to use a centralized hierarchy definition
- **GlossarySidebar**: Improved with auto-expand capabilities

## File Organization

Components are organized into logical groups:
- `/components/lessons/` - Lesson viewing and navigation
- `/components/exercises/` - Interactive practice
- `/components/vocabulary/` - Vocab lists and practice
- `/components/common/` - Shared UI components
- `/components/glossary/` - Grammar reference
- `/components/debug/` - Debug and development tools