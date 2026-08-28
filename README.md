# CFB runtime builder

Canvas-based visual editor for `BehaviorConfig` graphs (strategies as nodes,
`then`/`catch` edges). Build, view, and prototype-run a behavior graph, then
export a clean `BehaviorConfig` for your app.

Consumes the published `chain-functions-behavior` package as a normal consumer;
nothing lives inside the library.

## Run

```sh
bun install
bun start          # builds + serves on http://localhost:5173
```

Set `PORT` to change the port. `bun build` only builds (no server),
`bun run typecheck` type-checks.

## What works

- **View**: canvas graph of strategies; nodes show `fn`; entrypoints are green.
- **Navigate**: drag empty space to pan, wheel to zoom.
- **Edit**: drag nodes, drag a port (blue = `then`, red = `catch`) to create an
  edge, click a node/edge to edit (fn, mode, when, props, entrypoints), delete.
- **Undo/redo**: ⌘Z / ⇧⌘Z.
- **Prototype run**: pick an entrypoint, enter input JSON, Run — executed path
  highlighted, result shown, config validated.
- **Persist**: Save project (`.json` with `{config, layout}`), Open, Export
  config (clean `BehaviorConfig`).

## Project file format

```ts
type Project = {
  config: BehaviorConfig   // what goes to createBehaviorRunner / createChainBehavior
  layout: Record<string, { x: number; y: number }>  // canvas positions, not part of config
}
```