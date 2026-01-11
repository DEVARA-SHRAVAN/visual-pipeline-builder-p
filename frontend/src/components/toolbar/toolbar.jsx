"use client";

import { useStore } from "../store";
import { shallow } from "zustand/shallow";
import { DraggableNode } from "../draggable-node";
import { SubmitButton } from "../submit";
import { nodes as nodeList } from "./nodes-nav";
import { Card } from "../ui/card";
import { Switch } from "../ui/switch";
import { Button } from "../ui/button";
import { HamburgerButton } from "./hamburger-button";
import { toast } from "sonner";
import { useEffect, useState } from "react";

const selector = (state) => ({
  isCustomEdge: state.isCustomEdge,
  isAnimated: state.isAnimated,
  toggleEdgeType: state.toggleEdgeType,
  toggleAnimation: state.toggleAnimation,
  getNodes: state.getNodes,
  getEdges: state.getEdges,
  setNodes: state.setNodes,
  setEdges: state.setEdges,
});

export const PipelineToolbar = () => {
  const {
    isCustomEdge,
    isAnimated,
    toggleEdgeType,
    toggleAnimation,
    getNodes,
    getEdges,
    setNodes,
    setEdges,
  } = useStore(selector, shallow);
  const snapToGrid = useStore((s) => s.snapToGrid);
  const toggleSnapToGrid = useStore((s) => s.toggleSnapToGrid);

  /* ------------------ DARK / LIGHT MODE ------------------ */
  const [dark, setDark] = useState(false);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", dark);
  }, [dark]);

  /* ------------------ SAVE ------------------ */
  const handleSavePipeline = () => {
    localStorage.setItem(
      "vectorShiftPipeline",
      JSON.stringify({
        nodes: getNodes(),
        edges: getEdges(),
      })
    );
    toast.success("Pipeline saved successfully");
  };

  /* ------------------ LOAD ------------------ */
  const handleLoadPipeline = () => {
    const saved = localStorage.getItem("vectorShiftPipeline");
    if (!saved) return toast.error("No saved pipeline found");

    const { nodes, edges } = JSON.parse(saved);
    setNodes(nodes);
    setEdges(edges);
    toast.success("Pipeline loaded successfully");
  };

  /* ------------------ DELETE ALL ------------------ */
  const handleDeleteAll = () => {
    if (!window.confirm("Delete all nodes and edges?")) return;
    setNodes([]);
    setEdges([]);
    toast.success("Pipeline cleared");
  };

  return (
    <Card
      className="
        bg-white dark:bg-neutral-900
        text-gray-900 dark:text-white
        border-b border-gray-200 dark:border-neutral-800
      "
    >
      <div className="flex items-center justify-between px-4 py-3">

        {/* LEFT */}
        <div className="flex items-center gap-6">

          {/* BRAND */}
          <div className="flex items-center gap-3">
            <div
              className="
                w-14 h-14 rounded-lg
                bg-gradient-to-br from-indigo-600 to-purple-700
                flex items-center justify-center
                text-white font-bold text-xl
              "
            >
              PB
            </div>

            <div className="hidden md:flex flex-col leading-tight">
              <span className="font-semibold text-base">
                Pipeline Builder
              </span>
              <span className="text-xs text-gray-600 dark:text-gray-300">
                Visual Workflow Designer
              </span>
            </div>
          </div>

          {/* NODE PALETTE */}
          <div className="hidden lg:grid grid-flow-col auto-cols-[minmax(60px,1fr)] gap-2 items-center">
            {nodeList.map((node) => (
              <DraggableNode
                key={node.type}
                className="w-full"
                type={node.type}
                label={node.label}
                icon={node.icon}
              />
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-6">
          <HamburgerButton />

          <div className="hidden lg:flex items-center gap-4">

            <Button variant="destructive" size="sm" onClick={handleDeleteAll}>
              Delete All
            </Button>

            <Button variant="outline" size="sm" onClick={handleSavePipeline}>
              Save
            </Button>

            <Button variant="outline" size="sm" onClick={handleLoadPipeline}>
              Load
            </Button>
<Button
  variant="outline"
  size="sm"
  onClick={toggleSnapToGrid}
>
  {snapToGrid ? "Grid ON" : "Grid OFF"}
</Button>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setDark(!dark)}
            >
              {dark ? "Light" : "Dark"}
            </Button>

            {/* EDGE SETTINGS */}
            <div className="flex flex-col items-center space-y-1 w-16">
              <Switch
                checked={isCustomEdge}
                onCheckedChange={toggleEdgeType}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Deletable
              </span>
            </div>

            <div className="flex flex-col items-center space-y-1 w-16">
              <Switch
                checked={isAnimated}
                onCheckedChange={toggleAnimation}
              />
              <span className="text-xs text-gray-500 dark:text-gray-400">
                Animated
              </span>
            </div>

            <SubmitButton className="w-full aspect-square" />
          </div>
        </div>
      </div>
    </Card>
  );
};
