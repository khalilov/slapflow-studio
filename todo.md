# Рефактор: CFB-графы + loomel + сетка

Цель: переложить логику редактора на CFB-граф (догфудинг), рендерить через loomel/DOM,
добавить дискретную привязку к точечной сетке.

Решения:
- Логика редактора — фиксированный встроенный `BehaviorConfig` (`editor.*`), самохостинг — отдельный шаг.
- Панель переводится на loomel в этой же итерации.
- Гибрид раннера: `runSync` для pointer/wheel/keydown, `run` для `cmd.run`.

## Фаза 0 — модель

- [ ] `src/model.ts`: `GAP = 24`, `NODE_W` 190→192, `NODE_H` 46→48, autolayout `gapX` 90→96, `gapY` 70→72.

## Фаза 1 — движок-ядро

- [ ] `EditorState` (context): `{ graph, selection, runPath, runOutcome, view, pointer, history, ... }`.
- [ ] `dispatch(event)` → `runner.run('dispatch', state, event)`; `runSync` для pointer/wheel/keydown, `run` только для `cmd.run`.
- [ ] `src/editorConfig.ts` — граф логики редактора: корневой `dispatch` (selector по `$input.type`) + ветви pointerdown/move/up/wheel/keydown/cmd.
- [ ] `src/editorActions.ts` — слой эффектов: `hitTest`, `setMode`, `snapMove`, `pan`, `zoom`, `undo/redo`, CRUD-команды, `render`. Ветвление — в графе, экшены только мутируют context и рендерят.

## Фаза 2 — рендер loomel + DOM

- [ ] `src/GraphView.ts` → `#world` (CSS transform translate/scale) + node divs (loomel) + SVG-слой рёбер (нативный `createElementNS`, loomel умеет только HTMLElement) + `#grid` overlay (screen-space: `background-size: GAP*zoom`, `background-position: view.x view.y`).
- [ ] Хит-тест через `e.target.closest` + `data-*` атрибуты; удалить `hitPort/hitNode/hitEdge/distanceToSegment/curve/arrowhead/truncate`.
- [ ] Снап в `doMoveSnap` и при создании ноды: `Math.round(v / GAP) * GAP`.

## Фаза 3 — панель

- [ ] `src/panel.ts` → loomel; кнопки эмитят `cmd.*` в `dispatch` вместо `PanelHandlers`.

## Фаза 4 — сборка

- [ ] `src/app.ts`: wiring, клавиатура через dispatch, удаление canvas-рендера.

## Не трогаем

- `src/run.ts`, `src/demos/*`, формат проекта (`{ config, layout }`).

## Потом

- Самохостинг: редактирование графа логики самого редактора в редакторе.