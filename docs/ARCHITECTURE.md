# Architecture

## Project Philosophy

Everything Offline is an offline-first collection of browser tools.

Every tool must work locally whenever technically possible.

User files must never leave the browser unless absolutely required by the feature.

Privacy is the default.

Performance is a feature.

---

# Directory Structure

## app

Application bootstrap.

Contains global providers, application initialization and routing.

---

## assets

Static assets.

Icons, fonts, images.

---

## components

Reusable UI components.

Must not contain business logic.

---

## features

Reusable business features shared between multiple modules.

Example:

- Search
- Favorites
- Recent Files

---

## layouts

Application layouts.

Example:

MainLayout

---

## modules

The heart of the project.

Every tool lives inside its own folder.

Example:

modules/

image-compressor/

pdf-merge/

json-formatter/

No module may directly depend on another module.

Shared functionality must be extracted into shared/ or features/.

---

## pages

Application pages.

Responsible only for composing layouts and modules.

---

## services

Application-wide services.

Example:

Storage

File System

Settings

---

## shared

Shared utilities.

Examples:

hooks

helpers

constants

utils

---

## styles

Global styles.

Variables.

Typography.

Theme.

---

## types

Global TypeScript types.

---

# Development Rules

Business logic must never live inside UI components.

Keep modules independent.

Avoid unnecessary dependencies.

Reuse existing components before creating new ones.

Everything must remain buildable after every change.

Do not add libraries without explicit approval.

Prefer browser APIs over third-party packages.

Offline-first whenever technically possible.