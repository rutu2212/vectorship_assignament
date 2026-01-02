import { createWithEqualityFn } from "zustand/traditional";
import {
  addEdge,
  applyNodeChanges,
  applyEdgeChanges,
  MarkerType,
} from "reactflow";

// Store for pipeline nodes and edges
export const useStore = createWithEqualityFn(
  (set, get) => ({
    nodes: [],
    edges: [],
    nodeIDs: {},

    // Generate unique node ID
    getNodeID: (type) => {
      const newIDs = { ...get().nodeIDs };
      if (newIDs[type] === undefined) newIDs[type] = 0;
      newIDs[type] += 1;
      set({ nodeIDs: newIDs });
      return `${type}-${newIDs[type]}`;
    },

    // Add a new node
    addNode: (node) => {
      set({ nodes: [...get().nodes, node] });
    },

    // Apply changes from ReactFlow
    onNodesChange: (changes) => {
      set({
        nodes: applyNodeChanges(changes, get().nodes || []),
      });
    },
    onEdgesChange: (changes) => {
      set({
        edges: applyEdgeChanges(changes, get().edges || []),
      });
    },

    // Connect two nodes
    onConnect: (connection) => {
      set({
        edges: addEdge(
          {
            ...connection,
            type: "smoothstep",
            animated: true,
            markerEnd: { type: MarkerType.Arrow, height: 20, width: 20 },
          },
          get().edges || []
        ),
      });
    },

    // Update a field inside a node's data
    updateNodeField: (nodeId, fieldName, fieldValue) => {
      set({
        nodes: get().nodes.map((node) => {
          if (node.id === nodeId) {
            node.data = { ...node.data, [fieldName]: fieldValue };
          }
          return node;
        }),
      });
    },
  }),
  (a, b) => a === b // equality function to prevent unnecessary re-renders
);
