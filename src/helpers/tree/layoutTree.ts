import { H_GAP, NODE_W, V_GAP, nodeHeight } from '~/helpers/graph/layout'
import { type NodeKind } from '~/shared/types'
import { type TreeLayoutOptions } from '~/types'

export type LayoutNode = {
  id: string
  depth: number
  kind: NodeKind
}

export type LayoutSource = {
  roots: readonly LayoutNode[]
  children(id: string): readonly LayoutNode[]
}

type Point = { x: number; y: number }
type Contour = { left: number[]; right: number[] }
type PositionedNode = Point & { id: string; height: number }
type Subtree = { root: PositionedNode; nodes: PositionedNode[]; contour: Contour }

const ROOT_GAP = 48

const shiftContour = (contour: Contour, offset: number): void => {
  for (let depth = 0; depth < contour.left.length; depth += 1) {
    contour.left[depth] += offset
    contour.right[depth] += offset
  }
}

const mergeContour = (target: Contour, source: Contour): void => {
  for (let depth = 0; depth < source.left.length; depth += 1) {
    target.left[depth] = Math.min(target.left[depth] ?? Infinity, source.left[depth])
    target.right[depth] = Math.max(target.right[depth] ?? -Infinity, source.right[depth])
  }
}

const layoutSubtree = (node: LayoutNode, source: LayoutSource, vGap: number): Subtree => {
  const children = source.children(node.id).map((child) => layoutSubtree(child, source, vGap))
  const accumulated: Contour = { left: [], right: [] }
  const height = nodeHeight(node)

  children.forEach((child, index) => {
    let offset = 0

    if (index > 0) {
      for (let depth = 0; depth < child.contour.left.length; depth += 1) {
        const previous = accumulated.right[depth]

        if (previous !== undefined) {
          offset = Math.max(offset, previous + vGap - child.contour.left[depth])
        }
      }
      shiftContour(child.contour, offset)
      for (const childNode of child.nodes) {
        childNode.y += offset
      }
    }
    mergeContour(accumulated, child.contour)
  })

  const first = children[0]?.root
  const last = children[children.length - 1]?.root
  const rootCenter = first && last ? (first.y + first.height / 2 + last.y + last.height / 2) / 2 : height / 2
  const root: PositionedNode = {
    id: node.id,
    x: node.depth * (NODE_W + H_GAP),
    y: rootCenter - height / 2,
    height,
  }
  const contour: Contour = { left: [root.y], right: [root.y + height] }

  for (let depth = 0; depth < accumulated.left.length; depth += 1) {
    contour.left[depth + 1] = accumulated.left[depth]
    contour.right[depth + 1] = accumulated.right[depth]
  }

  const nodes = [root, ...children.flatMap(({ nodes: placed }) => placed)]
  const normalize = -root.y

  for (const item of nodes) {
    item.y += normalize
  }
  shiftContour(contour, normalize)
  return { root, nodes, contour }
}

export const layoutTree = (
  source: LayoutSource,
  { vGap = V_GAP, rootGap = ROOT_GAP }: TreeLayoutOptions = {}
): Map<string, Point> => {
  const positions = new Map<string, Point>()
  let cursorY = 0

  for (const root of source.roots) {
    const subtree = layoutSubtree(root, source, vGap)
    const minY = Math.min(...subtree.nodes.map(({ y }) => y))
    const maxY = Math.max(...subtree.nodes.map(({ y, height }) => y + height))
    const offset = cursorY - minY

    for (const { id, x, y } of subtree.nodes) {
      positions.set(id, { x, y: y + offset })
    }
    cursorY = maxY + offset + rootGap
  }
  return positions
}
