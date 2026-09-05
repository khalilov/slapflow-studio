# Conventions

## Global rules

- Before each iteration, check the global rules (`~/.config/opencode/AGENTS.md`).

## Slapflow strategy naming

- Все стратегии (`strategies` в `runtime.json`) именуются в **kebab-case**: слова разделяются дефисом `-`.
- Пространства имён разделяются точкой (**dot-семантика**): `create.view-actions`, `cmd.file.new`, `command.file.new`.
- `camelCase` и `PascalCase` в идентификаторах стратегий не используются.

Примеры:

- `create.layout`, `create.file-view`, `create.view-actions`
- `command.file.new`, `cmd.file.new`, `cmd.file.export`
- `ui.command`, `editor.command`
