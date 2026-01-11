import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";

/* =======================
   CONSTANTS
======================= */
const DEFAULT_MARKER = {
  type: MarkerType.ArrowClosed,
  width: 12,
  height: 12,
  color: "#b1b1b7",
};

export const useStore = create(
  persist(
    (set, get) => ({
      /* =======================
         CORE STATE
      ======================= */
      nodes: [],
      edges: [],
      nodeIDs: {},

      /* =======================
         HISTORY (UNDO / REDO)
      ======================= */
      history: [],
      future: [],

      /* =======================
         UI / PIPELINE STATE
      ======================= */
      pipelineStats: null,
      isStatsDialogOpen: false,
      validationMessages: [],
      showConfetti: false,

      isCustomEdge: true,
      isAnimated: true,
      isMenuOpen: false,

      /* NEW */
      snapToGrid: true,

      /* =======================
         HELPERS
      ======================= */
      getNodes: () => get().nodes,
      getEdges: () => get().edges,

      getNodeID: (type) => {
        const newIDs = { ...get().nodeIDs };
        if (newIDs[type] === undefined) newIDs[type] = 0;
        newIDs[type] += 1;
        set({ nodeIDs: newIDs });
        return `${type}-${newIDs[type]}`;
      },

      /* =======================
         HISTORY HELPERS
      ======================= */
      pushHistory: () => {
        const { nodes, edges, history } = get();
        set({
          history: [...history, { nodes, edges }],
          future: [],
        });
      },

      undo: () => {
        const { history, nodes, edges, future } = get();
        if (history.length === 0) return;

        const previous = history[history.length - 1];

        set({
          nodes: previous.nodes,
          edges: previous.edges,
          history: history.slice(0, -1),
          future: [{ nodes, edges }, ...future],
        });
      },

      redo: () => {
        const { future, nodes, edges, history } = get();
        if (future.length === 0) return;

        const next = future[0];

        set({
          nodes: next.nodes,
          edges: next.edges,
          future: future.slice(1),
          history: [...history, { nodes, edges }],
        });
      },

      /* =======================
         NODE OPERATIONS
      ======================= */
      addNode: (node) => {
        get().pushHistory();
        set({ nodes: [...get().nodes, node] });
      },

      setNodes: (nodes) => {
        get().pushHistory();
        set({ nodes });
      },

      onNodesChange: (changes) => {
        get().pushHistory();
        set({
          nodes: applyNodeChanges(changes, get().nodes),
        });
      },

      updateNodeField: (nodeId, fieldName, fieldValue) => {
        get().pushHistory();
        set({
          nodes: get().nodes.map((node) =>
            node.id === nodeId
              ? { ...node, data: { ...node.data, [fieldName]: fieldValue } }
              : node
          ),
        });
      },

      removeNode: (nodeId) => {
        get().pushHistory();
        set({
          nodes: get().nodes.filter((n) => n.id !== nodeId),
          edges: get().edges.filter(
            (e) => e.source !== nodeId && e.target !== nodeId
          ),
        });
      },

      /* =======================
         EDGE OPERATIONS
      ======================= */
      onEdgesChange: (changes) => {
        get().pushHistory();
        set({
          edges: applyEdgeChanges(changes, get().edges),
        });
      },

      setEdges: (updater) => {
        get().pushHistory();
        set({
          edges:
            typeof updater === "function"
              ? updater(get().edges)
              : updater,
        });
      },

      onConnect: (connection) => {
        get().pushHistory();
        set({
          edges: addEdge(
            {
              ...connection,
              type: get().isCustomEdge ? "custom" : "base",
              animated: get().isAnimated,
              markerEnd: DEFAULT_MARKER,
            },
            get().edges
          ),
        });
      },

      /* =======================
         PIPELINE STATS
      ======================= */
      setPipelineStats: (stats) =>
        set({
          pipelineStats: stats,
          showConfetti: stats?.is_dag && stats?.is_pipeline,
        }),

      setStatsDialogOpen: (isOpen) =>
        set((state) => ({
          isStatsDialogOpen: isOpen,
          pipelineStats: isOpen ? state.pipelineStats : null,
          showConfetti: isOpen ? state.showConfetti : false,
        })),

      /* =======================
         UI TOGGLES
      ======================= */
      toggleEdgeType: () =>
        set((state) => {
          const next = !state.isCustomEdge;
          return {
            isCustomEdge: next,
            edges: state.edges.map((edge) => ({
              ...edge,
              type: next ? "custom" : "base",
              deletable: next,
            })),
          };
        }),

      toggleAnimation: () =>
        set((state) => {
          const next = !state.isAnimated;
          return {
            isAnimated: next,
            edges: state.edges.map((edge) => ({
              ...edge,
              animated: next,
            })),
          };
        }),

      toggleSnapToGrid: () =>
        set((state) => ({ snapToGrid: !state.snapToGrid })),

      toggleMenu: () =>
        set((state) => ({ isMenuOpen: !state.isMenuOpen })),
    }),
    {
      name: "pipeline-storage",
      partialize: (state) => ({
        nodes: state.nodes,
        edges: state.edges,
        nodeIDs: state.nodeIDs,
        isCustomEdge: state.isCustomEdge,
        isAnimated: state.isAnimated,
        snapToGrid: state.snapToGrid,
      }),
    }
  )
);
