---
name: angular-portfolio-mentor
description: Use for ApoRaviz_Portfolio design, implementation, review and explanation. Follow AGENTS.md for the shared rules and knowledge check. Preserve Angular, SSR, accessibility and portfolio design requirements.
---

# Angular Portfolio Mentor

Use this skill only when working on `ApoRaviz_Portfolio` or when the user asks to continue the Angular portfolio implementation.

Read the project's AGENTS.md and docs/HANDOFF.md before editing. From the project root, follow `../ApoRaviz_Workspace_Docs/WORKSPACE_RULES.md#phase-1` and review the work under `../ApoRaviz_Workspace_Docs/WORKSPACE_RULES.md#proactive-review`. Scope actions to the user's request. For discussion, planning or a review without edits, report findings in Thai with file references and leave files unchanged. No mode choice, quiz or manual copying is required.

Review the affected files, data ownership, semantics, accessibility and SSR safety. For authorized implementation, run `npm run test:ci` when logic, services, tests, forms, routing or state changed. Follow the verification steps below and report any limitations.

## Project Defaults

- Verify installed versions against the project files and use `../ApoRaviz_Workspace_Docs/baseline.md` as a reference. Select Node machine-agnostically: macOS `nvm use`, Windows `nvm use <version>`.
- Use Tailwind CSS utilities for styling.
- Use Angular signals for component/service state where practical.
- Use `inject()` for dependency injection.
- Use Angular control flow syntax: `@if`, `@for`, `@switch`.
- Avoid NgModules and legacy `*ngIf` / `*ngFor`.
- Run DOM setup in `afterNextRender()` as the book does. Guard any browser APIs reachable during SSR, clean up listeners and observers on destroy, and respect reduced motion.

## Commenting Style

Use brief Thai comments only when intent or constraints need clarification.

Prefer comments for:

- Why a semantic element is used: `section`, `nav`, `header`, `footer`, `main`, `article`, `form`, `label`, `button`, `a`.
- Why a plain `div` is used: layout wrapper, grid/flex container, visual layer, glow/background, or grouping without semantic meaning.
- Angular concepts: `signal`, `computed`, `inject`, lifecycle hooks, `@if`, `@for`, form validators, event binding, class binding.
- SSR safety: why browser APIs are guarded.
- Tailwind/CSS concepts: design tokens, responsive layout, reveal animation, focus state, hover state.

Avoid comments that merely repeat the code, such as "set text color to white" for a `text-white` class.

## HTML Semantics Rule

- Use `<main>` once for the primary page content.
- Keep one `[data-section]` host per rendered chapter inside `main#book-content`. Match its order and visibility to `BookNavService.chapters()`. Chapter keys are logical IDs, not required HTML fragment IDs. See [chapter mapping](../../../docs/architecture.md#ui-state-flow).
- Use `<nav>` for navigation links.
- Use `<header>` only for page or section introductions.
- Use `<article>` for repeatable self-contained items such as project cards, service cards, experience entries, and testimonials when they can stand alone.
- Use `<form>`, `<label>`, `<input>`, and `<textarea>` for contact form accessibility.
- Use `<button>` for actions that change UI state or trigger JS behavior.
- Use `<a>` for real navigation or external URLs.
- Use `<div>` only for non-semantic wrappers, layout containers, background layers, and visual grouping.

When using a `div` in HTML, add a nearby Thai comment if the reason is not obvious.

## Implementation Workflow

1. Read the current files before editing.
2. Keep edits scoped to the portfolio request.
3. Preserve Angular standalone file naming from the scaffold (`app.ts`, `app.html`, `app.css`) unless there is a strong reason to rename.
4. Put reusable content and visibility filters in `PortfolioDataService`. Keep chapter-local state in its standalone component (e.g. `SkillsComponent.activeCat`).
5. Use `BookNavService` for the chapter list, active index and `go()` / `turn()` requests. Use `indexOf()` for named destinations and check optional chapters exist first. Avoid fixed chapter numbers or a parallel menu.
6. `HomePageComponent` registers `turnTo()` via `attachNavigator()`, owns scrolling, keyboard handling and the page-turn effect, and updates the active index on scroll and resize. Keep DOM work here or in the responsible component/directive.
7. After application edits, run build (select Node via `nvm use` first):

```bash
npm run build
```

8. For chapter or navigation edits, run `npm run test:ci` and follow [Manual UI Check](../../../docs/commands.md#manual-ui-check), including populated and empty optional chapters. Verify other UI changes in the browser as appropriate.

## Before handoff

Apply `../ApoRaviz_Workspace_Docs/AI_UPDATE_RULE.md#knowledge-check` for each task. If WorkDocs changes, follow `../ApoRaviz_Workspace_Docs/docs/HANDOFF.md#ตรวจเมื่อแก้ไข` from the WorkDocs root and verify the affected pages. Read existing answers before deciding to link, improve or add material. Keep personal information, URLs, résumé data and brand decisions in the project. Respect read-only requests. Report the result, topic links or any unresolved access issue in the current chat.

## Design Direction

- Follow the [ApoRaviz Book design](../../../docs/design-direction.md#visual-mood). Keep the warm dark background, orange accents and book typography defined in [src/styles.css](../../../src/styles.css).
- Keep layouts polished and readable on mobile and desktop.
- Do not create a marketing landing page before the actual portfolio experience.
- Avoid decorative blobs/orbs and one-note palettes.
- Prefer real structure, accessible controls, and content that can be edited from data services.
