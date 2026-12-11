# Headless WordPress / Next.js Architecture

## Status

Proposal. The conversation names WordPress and Next.js as the intended direction, but does not approve a detailed implementation contract.

## Proposed shape

- WordPress serves as the editorial content source.
- Next.js renders the portfolio experience and creative interactions.
- Section documentation defines the content and fields before implementation.
- The visual node map has an accessible content/navigation fallback.

## Content boundaries

Potential content models include projects, experiments, bug chronicles, experience entries, and site settings. Exact models and fields remain pending until real content is supplied.

## Engineering constraints

- Do not couple content to invented schema fields.
- Keep animation client work isolated from content rendering where possible.
- Plan for image optimization, caching, responsive assets, and graceful failure.
- Do not publish private contact or project data without approval.

## Pending decisions

Deployment target, WordPress hosting, preview/publishing workflow, API choice, authentication needs, form delivery, analytics, and testing stack.

