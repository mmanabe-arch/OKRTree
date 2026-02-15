"use client";

import { useState, useCallback, useMemo, useRef } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  Node,
  Edge,
  useNodesState,
  useEdgesState,
  NodeMouseHandler,
  ReactFlowInstance,
  Panel,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { useAppStore } from "@/store/app-store";
import { OrgNode } from "@/types";
import { OrgTreeNode } from "./OrgTreeNode";
import { NodeDetailPanel } from "@/components/panels/NodeDetailPanel";
import { MemberDetailPanel } from "@/components/panels/MemberDetailPanel";
import { NodeEditModal } from "@/components/panels/NodeEditModal";
import { v4 as uuidv4 } from "uuid";

const nodeTypes = { orgNode: OrgTreeNode };

const HORIZONTAL_SPACING = 260;
const VERTICAL_SPACING = 120;

interface LayoutResult {
  nodes: Node[];
  edges: Edge[];
}

function layoutTree(
  allNodes: OrgNode[],
  parentId: string | null,
  x: number,
  y: number,
  depth: number
): { nodes: Node[]; edges: Edge[]; width: number } {
  const children = allNodes
    .filter((n) => n.parentId === parentId)
    .sort((a, b) => a.order - b.order);

  if (children.length === 0) {
    return { nodes: [], edges: [], width: 0 };
  }

  const resultNodes: Node[] = [];
  const resultEdges: Edge[] = [];

  // First pass: compute children widths
  const childLayouts: { nodes: Node[]; edges: Edge[]; width: number }[] = [];
  let totalChildrenWidth = 0;
  for (const child of children) {
    const childLayout = layoutTree(
      allNodes,
      child.id,
      0,
      y + VERTICAL_SPACING,
      depth + 1
    );
    const childWidth = Math.max(HORIZONTAL_SPACING, childLayout.width);
    childLayouts.push({ ...childLayout, width: childWidth });
    totalChildrenWidth += childWidth;
  }

  // Second pass: position children
  let currentX = x - totalChildrenWidth / 2;
  children.forEach((child, i) => {
    const childWidth = childLayouts[i].width;
    const childCenterX = currentX + childWidth / 2;

    resultNodes.push({
      id: child.id,
      type: "orgNode",
      position: { x: childCenterX - 100, y },
      data: { ...child },
      draggable: true,
    });

    if (parentId) {
      resultEdges.push({
        id: `e-${parentId}-${child.id}`,
        source: parentId,
        target: child.id,
        type: "smoothstep",
        style: { stroke: "#4CAF50", strokeWidth: 2 },
        animated: false,
      });
    }

    // Add grandchildren
    const subLayout = layoutTree(
      allNodes,
      child.id,
      childCenterX,
      y + VERTICAL_SPACING,
      depth + 1
    );
    resultNodes.push(...subLayout.nodes);
    resultEdges.push(...subLayout.edges);

    currentX += childWidth;
  });

  return { nodes: resultNodes, edges: resultEdges, width: totalChildrenWidth };
}

function buildLayout(allNodes: OrgNode[]): LayoutResult {
  const roots = allNodes.filter((n) => n.parentId === null).sort((a, b) => a.order - b.order);

  if (roots.length === 0) {
    return { nodes: [], edges: [] };
  }

  const resultNodes: Node[] = [];
  const resultEdges: Edge[] = [];

  // Place root nodes
  let totalWidth = 0;
  const rootLayouts: { nodes: Node[]; edges: Edge[]; width: number }[] = [];

  for (const root of roots) {
    const childLayout = layoutTree(allNodes, root.id, 0, VERTICAL_SPACING, 1);
    const rootWidth = Math.max(HORIZONTAL_SPACING, childLayout.width);
    rootLayouts.push({ ...childLayout, width: rootWidth });
    totalWidth += rootWidth;
  }

  let currentX = -totalWidth / 2;
  roots.forEach((root, i) => {
    const rootWidth = rootLayouts[i].width;
    const rootCenterX = currentX + rootWidth / 2;

    resultNodes.push({
      id: root.id,
      type: "orgNode",
      position: { x: rootCenterX - 100, y: 0 },
      data: { ...root },
      draggable: true,
    });

    // Offset child nodes
    const layout = rootLayouts[i];
    const offsetNodes = layout.nodes.map((n) => ({
      ...n,
      position: { x: n.position.x + rootCenterX - 0, y: n.position.y },
    }));
    resultNodes.push(...offsetNodes);

    // Edges from root to children
    const rootChildren = allNodes
      .filter((n) => n.parentId === root.id)
      .sort((a, b) => a.order - b.order);
    rootChildren.forEach((child) => {
      resultEdges.push({
        id: `e-${root.id}-${child.id}`,
        source: root.id,
        target: child.id,
        type: "smoothstep",
        style: { stroke: "#4CAF50", strokeWidth: 2 },
      });
    });

    resultEdges.push(...layout.edges);

    currentX += rootWidth;
  });

  return { nodes: resultNodes, edges: resultEdges };
}

export function TreeCanvas() {
  const { data, addNode } = useAppStore();
  const allNodes = useMemo(
    () => Object.values(data.nodes),
    [data.nodes]
  );

  const layout = useMemo(() => buildLayout(allNodes), [allNodes]);

  const [nodes, setNodes, onNodesChange] = useNodesState(layout.nodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(layout.edges);

  // Sync layout when data changes
  const prevLayoutRef = useRef(layout);
  if (prevLayoutRef.current !== layout) {
    prevLayoutRef.current = layout;
    setNodes(layout.nodes);
    setEdges(layout.edges);
  }

  const [hoveredNode, setHoveredNode] = useState<OrgNode | null>(null);
  const [hoverPos, setHoverPos] = useState({ x: 0, y: 0 });
  const [selectedMemberId, setSelectedMemberId] = useState<string | null>(null);
  const [editingNode, setEditingNode] = useState<OrgNode | null>(null);
  const hoverTimeoutRef = useRef<ReturnType<typeof setTimeout>>();
  const reactFlowInstance = useRef<ReactFlowInstance | null>(null);

  const onNodeMouseEnter: NodeMouseHandler = useCallback(
    (event, node) => {
      if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
      const orgNode = data.nodes[node.id];
      if (!orgNode) return;

      const rect = (event.target as HTMLElement)
        .closest(".react-flow__node")
        ?.getBoundingClientRect();
      if (rect) {
        let left = rect.right + 12;
        let top = rect.top;
        // Keep panel in viewport
        if (left + 360 > window.innerWidth) {
          left = rect.left - 372;
        }
        if (top + 400 > window.innerHeight) {
          top = window.innerHeight - 420;
        }
        setHoverPos({ x: left, y: Math.max(10, top) });
      }
      setHoveredNode(orgNode);
    },
    [data.nodes]
  );

  const onNodeMouseLeave: NodeMouseHandler = useCallback(() => {
    hoverTimeoutRef.current = setTimeout(() => {
      setHoveredNode(null);
    }, 200);
  }, []);

  const onNodeDoubleClick: NodeMouseHandler = useCallback(
    (_event, node) => {
      const orgNode = data.nodes[node.id];
      if (orgNode) {
        setHoveredNode(null);
        setEditingNode(orgNode);
      }
    },
    [data.nodes]
  );

  const handleAddChild = useCallback(
    (parentId: string | null) => {
      const siblings = allNodes.filter((n) => n.parentId === parentId);
      const newNode: OrgNode = {
        id: uuidv4(),
        name: "新しいノード",
        parentId,
        responsibleMemberId: null,
        objective: "",
        keyResults: [],
        weeklyActions: [],
        order: siblings.length,
      };
      addNode(newNode);
    },
    [allNodes, addNode]
  );

  const handleFitView = useCallback(() => {
    reactFlowInstance.current?.fitView({ padding: 0.2, duration: 300 });
  }, []);

  const selectedMember = selectedMemberId
    ? data.members[selectedMemberId]
    : null;

  return (
    <div className="w-full h-full relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        onNodeMouseEnter={onNodeMouseEnter}
        onNodeMouseLeave={onNodeMouseLeave}
        onNodeDoubleClick={onNodeDoubleClick}
        onInit={(instance) => {
          reactFlowInstance.current = instance;
          instance.fitView({ padding: 0.2 });
        }}
        fitView
        minZoom={0.1}
        maxZoom={2}
        defaultEdgeOptions={{
          type: "smoothstep",
          style: { stroke: "#4CAF50", strokeWidth: 2 },
        }}
        proOptions={{ hideAttribution: true }}
      >
        <Background color="#d4edda" gap={20} />
        <Controls
          showInteractive={false}
          className="!bg-white !border-gray-200 !shadow-md !rounded-lg"
        />
        <MiniMap
          nodeColor={() => "#4CAF50"}
          className="!bg-white !border-gray-200 !shadow-md !rounded-lg"
        />
        <Panel position="top-left" className="flex gap-2">
          <button
            onClick={() => handleAddChild(null)}
            className="bg-green-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-green-700 transition-colors shadow-sm"
          >
            + ルートノード追加
          </button>
          <button
            onClick={handleFitView}
            className="bg-white text-gray-700 px-3 py-1.5 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors shadow-sm border border-gray-200"
          >
            全体表示
          </button>
        </Panel>
      </ReactFlow>

      {/* Hover detail panel */}
      {hoveredNode && !editingNode && (
        <div
          onMouseEnter={() => {
            if (hoverTimeoutRef.current) clearTimeout(hoverTimeoutRef.current);
          }}
          onMouseLeave={() => setHoveredNode(null)}
        >
          <NodeDetailPanel
            node={hoveredNode}
            position={hoverPos}
            onMemberClick={(memberId) => {
              setHoveredNode(null);
              setSelectedMemberId(memberId);
            }}
          />
        </div>
      )}

      {/* Member detail panel */}
      {selectedMember && (
        <MemberDetailPanel
          member={selectedMember}
          onClose={() => setSelectedMemberId(null)}
        />
      )}

      {/* Node edit modal */}
      {editingNode && (
        <NodeEditModal
          node={editingNode}
          onClose={() => setEditingNode(null)}
        />
      )}
    </div>
  );
}
