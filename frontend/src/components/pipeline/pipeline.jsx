"use client";

import React, { useEffect } from "react";
import ReactFlow, {
  Background,
  Controls,
  MiniMap,
} from "reactflow";
import "reactflow/dist/style.css";
import { useStore } from "../store";

export default function Pipeline() {
  const {
    nodes,
    edges,
    onNodesChange,
    onEdgesChange,
    onConnect,
    snapToGrid,
    undo,
    redo,
    setNodes,
    setEdges,
  } = useStore();

  /* ===============================
     KEYBOARD SHORTCUTS
  =============================== */
  useEffect(() => {
    const handler = (e) => {
      // Undo → Ctrl + Z
      if (e.ctrlKey && e.key === "z") {
        e.preventDefault();
        undo();
      }

      // Redo → Ctrl + Y or Ctrl + Shift + Z
      if (
        e.ctrlKey &&
        (e.key === "y" || (e.shiftKey && e.key === "Z"))
      ) {
        e.preventDefault();
        redo();
      }

      // Delete selected
      if (e.key === "Delete") {
        setNodes((nds) => nds.filter((n) => !n.selected));
        setEdges((eds) => eds.filter((e) => !e.selected));
      }
    };

    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [undo, redo, setNodes, setEdges]);

  return (
    <div className="h-full w-full">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        snapToGrid={snapToGrid}
        snapGrid={[20, 20]}
        fitView
      >
        {/* GRID */}
        <Background
          gap={20}
          size={1}
          className="bg-white dark:bg-neutral-900"
        />

        {/* ZOOM / PAN CONTROLS */}
        <Controls />

        {/* MINI MAP */}
        <MiniMap
          pannable
          zoomable
          nodeColor={() => "#6366f1"}
          className="
            bg-white dark:bg-neutral-900
            border border-gray-300 dark:border-neutral-700
            rounded-lg shadow-md
          "
        />
      </ReactFlow>
    </div>
  );
}
