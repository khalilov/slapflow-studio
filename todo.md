# Todo: slapflow-studio

Цель: визуальный билдер `runtime.json` для slapflow — стратегии как ноды, `then`/`catch` как рёбра. Загрузить/собрать/прототипировать граф, экспортировать чистый конфиг.

## Конечная спецификация (target)

- **View**: canvas-граф; нода = стратегия (`fn` в тайтле, `id` мелочью), entrypoint-ноды помечены. Слои: edges (SVG) / labels / nodes.
- **Navigate**: пан пустого поля (drag), зум колесом вокруг курсора, fit-to-view при загрузке.
- **Edit**:
  - Добавить ноду (из меню стратегий / пустую).
  - Перетаскивать ноду; снап к сетке.
  - Создать ребро: тянуть из порта `then`/`catch` к другой ноде.
  - Выделить/редактировать ноду и ребро: `fn`, `mode`, `terminal`, `when`, `props`, entrypoints.
  - Удалить ноду/ребро.
- **Undo/redo**: ⌘Z / ⇧⌘Z (история графа).
- **Run (прототип)**: выбрать entrypoint, задать input JSON, Run — подсветить исполненный путь, показать результат, провалидировать конфиг. Заглушки-функции для симуляции.
- **Persist**: Save (`.json` `{config, layout}`), Open, Export (чистый `BehaviorConfig`).

## Сделано (baseline после чистки)

- Рендер графа: `buildTree` → `renderNodes`/`renderEdges`/`renderLabels`, компактная рекурсивная раскладка дерева с клонами (`layoutTree` + `originalId`), скруглённые изломы рёбер (`edgeRoute`/`roundedPath`), порты `in`/`then`/`catch`.
- Навигация: `graph.pan-*` + `graph.zoom` + `cmd.graph.update-transform`; `fitToView`.
- Точечная сетка с шагом `GAP`; ноды и labels позиционируются через `transform`.
- Базовое выделение ноды кликом: визуальная рамка и данные стратегии в консоли.
- File-меню: `file.new`/`file.open`/`file.export` (`parseGraph`/`serializeGraph`/`handleFileChange`/`saveAsFile`).
- Удалён legacy-слой (editing/history/project/saveProject/ui + helpers + `EditorState` и др. типы, `runtime.legacy.json`).

## Дальше (порядок)

- [ ] **Add node**: вернуть `addNode` в `graph/ops.ts` + экшен `cmd.add-node` + меню нод (список стратегий). Handles `originalId`↔`id` при клонировании.
- [ ] **Selection + edit ноды**: `selection-view` — форма (`fn`, `mode`, `terminal`, `when`, `props`, entrypoints), клик по ноде.
- [x] **Drag ноды**: перенос + снап; обновляются только нода и связанные с ней рёбра/labels.
- [ ] **Создание рёбер**: drag из порта `then`/`catch` → target; `addEdge`/`removeEdge`.
- [ ] **Undo/redo**: история `GraphModel` (past/future), ⌘Z/⇧⌘Z.
- [ ] **Run**: entrypoint-селектор + input JSON + запуск цепочки, подсветка пути (`runPath`), валидация; заглушки для симуляции.
- [ ] **SaveProject**: `toProject`-подобный хелпер + `file.save` (сейчас только new/open/export).

## Открытые вопросы

- Порядок отображения `when`/`mode`/`terminal` в ноду-баджи (см. обсуждение).
- Точная семантика «join-нод задаёт пространство» (разнёсенность веток, `dy` до 240px) требует отдельного решения.

## Не трогаем

- `parseGraph` / `serializeGraph` — стабильная пара загрузки/экспорта.
