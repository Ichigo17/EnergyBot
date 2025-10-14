# Contributing to Firefly Energy Bot System

Thank you for your interest in contributing to the Firefly Energy Bot System! This document provides guidelines for contributing to the project.

## Getting Started

1. **Fork the repository** on GitHub
2. **Clone your fork** locally:
   ```bash
   git clone https://github.com/yourusername/firefly-energy-bot.git
   cd firefly-energy-bot
   ```
3. **Install dependencies**:
   ```bash
   npm install
   ```
4. **Set up environment variables** (see `.env.example`)
5. **Start development server**:
   ```bash
   npm run dev
   ```

## Development Workflow

### Branch Naming Convention
- `feature/` - New features (e.g., `feature/admin-dashboard`)
- `fix/` - Bug fixes (e.g., `fix/chat-widget-scroll`)
- `docs/` - Documentation updates (e.g., `docs/api-guide`)
- `refactor/` - Code refactoring (e.g., `refactor/pricing-logic`)
- `test/` - Test additions/updates (e.g., `test/chat-e2e`)

### Commit Message Format
Follow [Conventional Commits](https://www.conventionalcommits.org/):

```
<type>(<scope>): <description>

[optional body]

[optional footer]
```

**Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation only
- `style:` - Code style changes (formatting, etc.)
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

**Examples:**
```bash
feat(chat): add conversation history persistence
fix(pricing): correct discount calculation for 100+ units
docs(readme): update deployment instructions
refactor(components): extract shared button logic
```

## Code Style Guidelines

### TypeScript/React
- Use **functional components** with hooks
- Use **TypeScript strict mode** - no `any` types
- Follow **React best practices** (proper key usage, avoid inline functions in JSX)
- Use **const** for variables that don't change
- Prefer **named exports** over default exports for utilities

### Component Structure
```tsx
import { useState } from "react";
import { ComponentProps } from "@/types";

// Props interface
interface MyComponentProps {
  title: string;
  onAction: () => void;
}

// Component
export default function MyComponent({ title, onAction }: MyComponentProps) {
  const [state, setState] = useState(false);
  
  return (
    <div data-testid="my-component">
      {/* Component JSX */}
    </div>
  );
}
```

### Styling
- Use **Tailwind CSS** utility classes
- Follow **design_guidelines.md** for colors and spacing
- Use **Shadcn UI** components when available
- Add `data-testid` attributes to interactive elements:
  ```tsx
  <Button data-testid="button-submit">Submit</Button>
  <Input data-testid="input-email" />
  ```

### File Organization
- **Components**: `client/src/components/ComponentName.tsx`
- **Pages**: `client/src/pages/PageName.tsx`
- **Types**: Define in component file or `shared/schema.ts`
- **Utils**: `client/src/lib/utils.ts`

## Testing

### Current Status
Testing infrastructure is planned for Phase 2. The current prototype relies on manual testing through the UI.

### Planned Testing Strategy
- E2E tests for user flows using Playwright
- Critical paths: chat interaction, pricing calculation, theme switching
- Accessibility tests (keyboard navigation, screen readers)

### Future Test Commands
```bash
npm test                 # Run all tests (not yet implemented)
npm run test:e2e        # Run E2E tests (not yet implemented)
npm run test:coverage   # Generate coverage report (not yet implemented)
```

## Pull Request Process

1. **Update your fork**:
   ```bash
   git checkout main
   git pull upstream main
   ```

2. **Create a feature branch**:
   ```bash
   git checkout -b feature/amazing-feature
   ```

3. **Make your changes** following code style guidelines

4. **Test thoroughly**:
   - Manual testing in browser
   - Check console for errors
   - Test dark/light modes
   - Verify responsive design

5. **Commit your changes**:
   ```bash
   git add .
   git commit -m "feat(scope): description"
   ```

6. **Push to your fork**:
   ```bash
   git push origin feature/amazing-feature
   ```

7. **Open a Pull Request**:
   - Use a clear, descriptive title
   - Reference any related issues
   - Describe changes and reasoning
   - Add screenshots for UI changes
   - Request review from maintainers

### PR Checklist
- [ ] Code follows style guidelines
- [ ] No console.log statements in production code
- [ ] Components have proper TypeScript types
- [ ] Interactive elements have `data-testid` attributes
- [ ] Dark mode works correctly
- [ ] Responsive design tested on mobile/tablet/desktop
- [ ] No eslint/TypeScript errors
- [ ] Documentation updated if needed

## Reporting Bugs

When reporting bugs, please include:

1. **Clear title** describing the issue
2. **Steps to reproduce** the bug
3. **Expected behavior** vs actual behavior
4. **Screenshots/videos** if applicable
5. **Environment details**:
   - Browser & version
   - Device type
   - OS version
6. **Console errors** if any

## Feature Requests

For feature requests, please:

1. **Check existing issues** to avoid duplicates
2. **Describe the feature** clearly
3. **Explain the use case** and benefits
4. **Provide examples** or mockups if possible

## Architecture Decisions

When proposing architectural changes:

- Discuss in an issue first
- Consider impact on existing features
- Maintain backward compatibility when possible
- Document breaking changes clearly

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Tailwind CSS](https://tailwindcss.com)
- [Shadcn UI](https://ui.shadcn.com)
- [OpenAI API Docs](https://platform.openai.com/docs)

## Community Guidelines

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Follow the [Code of Conduct](CODE_OF_CONDUCT.md)

## Getting Help

- **Questions?** Open a GitHub Discussion
- **Bugs?** Create a GitHub Issue
- **Security?** Email security@fireflyenergy.com

---

Thank you for contributing to Firefly Energy!
