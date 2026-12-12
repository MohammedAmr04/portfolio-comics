# Web Navigation

## Status

Approved interaction direction; behavior details pending.

## Concept

Keep a compact spider-web map fixed in a screen corner. It is a persistent navigation control, not a full-page section. Nodes link to the portfolio sections and the current section stays highlighted as the visitor scrolls.

## Proposed interactions

- Nodes represent major portfolio worlds.
- Hover/focus reveals a short label.
- Selecting a node moves to the corresponding section.
- The current location remains visually obvious while scrolling.
- The links, including Home, are in document order and remain keyboard accessible.

## Acceptance criteria

- Every destination is reachable without a pointer.
- Labels are understandable without animation.
- The map stays compact and does not occupy a content section.
- The map does not block quick recruiter access to About, Projects, Experience, Skills, or Contact.
- Reduced motion removes travel effects without removing orientation.

