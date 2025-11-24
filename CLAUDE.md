# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

---

## 📋 **MANDATORY: AI-Generated Documentation Rules**

### **Where to Put AI-Generated Documentation**

**RULE: All AI-generated documentation MUST go to `docs/ai-generated/`**

Never create documentation files in the project root. Always use the structured approach below.

#### Folder Structure
```
docs/ai-generated/
├── migrations/     # Code restructuring, refactoring, architecture changes
├── analysis/       # Code analysis, performance reviews, security audits
├── summaries/      # Session summaries, work completed logs
└── fixes/          # Bug fixes, issue resolutions, troubleshooting
```

#### File Naming Convention

**Format:** `YYYY-MM-DD-{type}-{brief-kebab-case-description}.md`

**Valid types:** `migration`, `analysis`, `summary`, `fix`

**Examples:**
```
✅ docs/ai-generated/migrations/2025-10-19-migration-i18n-restructure.md
✅ docs/ai-generated/analysis/2025-10-19-analysis-authentication-flow.md
✅ docs/ai-generated/fixes/2025-10-18-fix-supabase-auth-callback.md
✅ docs/ai-generated/summaries/2025-10-19-summary-project-setup.md

❌ I18N_MIGRATION.md (wrong: in root)
❌ migration-guide.md (wrong: missing date)
❌ docs/migrations.md (wrong: not in ai-generated folder)
```

#### Required Document Template

**Every AI-generated document MUST start with:**

```markdown
---
type: migration | analysis | summary | fix
generated_by: claude-sonnet-4.5
generated_at: YYYY-MM-DD
related_features: [feature1, feature2]
status: current
---

# [Descriptive Title]

> 🤖 **AI-Generated Documentation**
> Created by Claude on YYYY-MM-DD. Reflects project state at time of generation.

## Summary
[2-3 sentence overview]

## [Main Content Sections]
...

## Related Documentation
- Human guide: [docs/features/...]
- Architecture decision: [docs/architecture/decisions/...]
```

### **What NOT to Create**

**DO NOT create human-maintained documentation.** These are managed by the human developer:
```
docs/
├── features/          # Feature guides (human writes these)
├── architecture/      # System design docs (human writes these)
├── onboarding/        # Getting started (human writes these)
└── README.md          # Documentation index (human maintains)
```

**If you want to suggest new human documentation:**
- Mention it in your response
- Suggest the file path
- DO NOT create the file
- Let the user decide

---

## Development Commands

```bash
# Development
npm run dev          # Start development server at http://localhost:3000/en

# Build & Production
npm run build        # Build for production
npm run start        # Start production server

# Code Quality
npm run lint         # Run ESLint

# Translation Management
npm run i18n:validate            # Validate translation structure
npm run i18n:coverage            # Show translation completion %
npm run i18n:add <domain> <file> # Create new translation namespace
npm run i18n:translate <file> <locale>  # Generate LLM translation prompt
```

## Architecture Overview

### Next.js 14 App Router with Internationalization

This is a **Next.js 14** starter template using the **App Router** with multi-language support via **next-intl**. All routes are automatically prefixed with locale codes (e.g., `/en`, `/zh`, `/es`).

### Route Structure

- **Root layout**: `app/layout.tsx` - Minimal root layout
- **Locale-specific layout**: `app/[locale]/layout.tsx` - Contains all providers and locale validation
- **Pages**: All pages live under `app/[locale]/` with automatic locale routing
- **Middleware**: `middleware.ts` handles locale detection and routing

### Internationalization (i18n)

The i18n implementation uses **next-intl** with a **domain-driven namespace structure** optimized for scale:

- **Configuration**:
  - `i18n/routing.ts` - Defines supported locales (`en`, `zh`, `es`) and default locale
  - `i18n/request.ts` - Configured to load messages from `i18n/locales/{locale}/index.ts`
  - `middleware.ts` - Handles locale detection and routing

- **Translation Structure** (Domain-Driven):
  ```
  i18n/locales/{locale}/
  ├── shared/          # Common translations (navigation, actions, validation)
  ├── marketing/       # Public pages (home, features, about)
  ├── auth/           # Authentication (future)
  ├── dashboard/      # User features (future)
  └── index.ts        # Aggregates all domains
  ```

- **Translation Files**:
  - Organized by **domain** and **feature**, not by page
  - `shared/` contains reusable translations (navigation, actions, status, validation, theme)
  - `marketing/` contains public marketing pages
  - Each locale directory has identical structure
  - Index files aggregate all namespaces into nested objects

- **Navigation**:
  - Use `lib/navigation.ts` exports (not next/link or next/navigation directly)
  - `Link`, `redirect`, `usePathname`, `useRouter` are locale-aware wrappers
  - These automatically handle locale prefixes in URLs

- **Translation Workflow** (LLM-Assisted):
  - English (`en/`) is the source of truth - always edit here first
  - Use `npm run i18n:translate <file> <locale>` to generate LLM prompts
  - Run `npm run i18n:validate` to check structure consistency
  - See `i18n/CONVENTIONS.md` for detailed guidelines

### Provider Architecture

Providers are nested in `app/[locale]/layout.tsx` in this order:
1. **NextIntlClientProvider** - Internationalization context
2. **ThemeProvider** - Dark/light mode with system preference detection
3. **QueryProvider** - TanStack Query for server state management
4. **Toaster** - Toast notifications via Sonner

### Path Aliases

TypeScript is configured with `@/*` path alias mapping to the root directory:
```typescript
import { Link } from '@/lib/navigation';
import { cn } from '@/lib/utils';
```

### UI Components

- **shadcn/ui** components in `components/ui/` - Built with Radix UI primitives
- Custom components in `components/` (header, footer, theme-toggle, language-switcher)
- Styling with **Tailwind CSS** and `cn()` utility for class merging

### Key Configuration Details

- **TypeScript**: Strict mode enabled, paths configured with `@/*` alias
- **Next.js Config**: Wrapped with `createNextIntlPlugin` for i18n support
- **Optimizations**: `optimizePackageImports` enabled for lucide-react
- **Static Generation**: `generateStaticParams()` in locale layout generates paths for all supported locales

## Adding New Features

### Adding a New Page

1. Create page under `app/[locale]/your-page/page.tsx`
2. Determine the appropriate domain (`shared/`, `marketing/`, `auth/`, etc.)
3. Add translation file: `i18n/locales/en/{domain}/your-page.json`
4. Import in `i18n/locales/en/index.ts` under the appropriate domain
5. Use `npm run i18n:translate {domain}/your-page.json {locale}` for other locales
6. Run `npm run i18n:validate` to verify structure
7. Use locale-aware `Link` from `@/lib/navigation` for navigation

### Adding Translation Namespaces

**Quick method:**
```bash
npm run i18n:add marketing pricing
# Creates marketing/pricing.json in all locales
```

**Manual method:**
1. Create `i18n/locales/en/{domain}/{file}.json` with English translations
2. Use `npm run i18n:translate {domain}/{file}.json zh` to translate
3. Repeat for all locales (`es`, etc.)
4. Update all `index.ts` files to import the new namespace
5. Run `npm run i18n:validate` to verify

**Usage in components:**
```typescript
const t = useTranslations('shared.navigation');     // shared domain
const t = useTranslations('marketing.home.hero');   // marketing domain, home file, hero section
```

### Adding New Locales

1. Add locale to `i18n/routing.ts` locales array
2. Create directory structure: `i18n/locales/{locale}/shared/`, `i18n/locales/{locale}/marketing/`
3. Copy all JSON files from `en/` to the new locale directory
4. Translate all JSON values using LLM (keys stay the same)
5. Create `i18n/locales/{locale}/index.ts` matching `en/index.ts` structure
6. Run `npm run i18n:validate` to check structure
7. Update type definitions in `i18n/types/index.ts` if present

### Adding shadcn/ui Components

shadcn/ui components should be added via CLI and will be placed in `components/ui/`.

## Translation Management

### Validation & Quality

Before committing translation changes:
```bash
npm run i18n:validate   # Check structure consistency
npm run i18n:coverage   # View completion status
```

### Best Practices

- **Always edit English first** - `i18n/locales/en/` is the source of truth
- **Use domain organization** - Put shared content in `shared/`, feature content in appropriate domain
- **Keep structure flat** - Max 3-4 levels of nesting in JSON
- **Validate frequently** - Run `npm run i18n:validate` during development
- **Leverage LLMs** - Use `npm run i18n:translate` for quick translations
- See `i18n/CONVENTIONS.md` for detailed guidelines and anti-patterns
