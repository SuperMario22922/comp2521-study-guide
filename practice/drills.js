const CODING_DRILLS = [
  {
    "id": "01-copy-evens",
    "title": "Fill an output array",
    "group": "Arrays and linked lists",
    "prompt": "Copy the even values from values into out, in the same order. Return the number written. The caller supplies n slots and expects you to leave all unused slots alone.",
    "lesson": "p-start/c-basics-to-keep-handy",
    "examples": [
      "array-count"
    ],
    "firstCase": {
      "input": "Values [4, 5, 0, 7]",
      "expected": "count 2, out [4, 0, -99, -99]"
    }
  },
  {
    "id": "02-count-rises",
    "title": "Count rises in a list",
    "group": "Arrays and linked lists",
    "prompt": "Count the adjacent pairs where the second value is larger than the first. Return 0 for an empty or single-node list. Keep the input links as supplied.",
    "lesson": "p-lists/walk-count-search-or-relink",
    "examples": [
      "list-walk"
    ],
    "support": "list",
    "firstCase": {
      "input": "List [2, 4, 3, 5, 5]",
      "expected": "2"
    }
  },
  {
    "id": "03-recursive-append",
    "title": "Recursively append two lists",
    "group": "Arrays and linked lists",
    "prompt": "Return the first node of the joined list. Reuse the original nodes with recursion. The two inputs are separate. For an empty first list, return the second head directly.",
    "lesson": "p-lists/walk-count-search-or-relink",
    "examples": [
      "append-recursive"
    ],
    "support": "list",
    "firstCase": {
      "input": "First list [4, 2]\nSecond list [7, 9]",
      "expected": "[4, 2, 7, 9]; reused nodes"
    }
  },
  {
    "id": "04-append-value",
    "title": "Append a new node",
    "group": "Arrays and linked lists",
    "prompt": "Use the supplied newNode helper. Append to a list that has first and last pointers. Update both fields when you add its first node.",
    "lesson": "p-pointers/append-one-value-to-an-output-list",
    "examples": [
      "append-value"
    ],
    "support": "list",
    "firstCase": {
      "input": "Start with []\nAppend 4",
      "expected": "[4]"
    }
  },
  {
    "id": "05-reverse-list",
    "title": "Reverse a linked list",
    "group": "Arrays and linked lists",
    "prompt": "Reverse next links using the original nodes, and return the new head. An empty list returns NULL. The old first node must end up last.",
    "lesson": "p-lists/walk-count-search-or-relink",
    "examples": [
      "reverse-list"
    ],
    "support": "list",
    "firstCase": {
      "input": "List [4, 2, 7]",
      "expected": "[7, 2, 4]"
    }
  },
  {
    "id": "06-merge-ordered",
    "title": "Merge two sorted lists",
    "group": "Arrays and linked lists",
    "prompt": "Build a fresh sorted list from the two supplied sorted lists. Use ListNew and newNode. Keep duplicate values and leave both inputs alone.",
    "lesson": "p-lists/a-new-sorted-list",
    "examples": [
      "merge-ordered"
    ],
    "support": "list",
    "firstCase": {
      "input": "Left [1, 4]\nRight [2, 4, 8]",
      "expected": "[1, 2, 4, 4, 8]"
    }
  },
  {
    "id": "07-longest-rise",
    "title": "Find the first longest rising run",
    "group": "Arrays and linked lists",
    "prompt": "Return the original node where the longest strictly rising run begins. Keep the earlier run on a tie. A single node is a valid run. An empty list returns NULL.",
    "lesson": "p-lists/current-candidate-and-best-answer",
    "examples": [
      "longest-rise"
    ],
    "support": "list",
    "firstCase": {
      "input": "List [2, 3, 0, 1, 2, 4]",
      "expected": "index 2, value 0"
    }
  },
  {
    "id": "08-shortest-sublist",
    "title": "Find and copy the shortest sublist",
    "group": "Arrays and linked lists",
    "prompt": "Find the shortest consecutive range that starts with start and ends with end. Keep the earlier range on a tie. Return a new list, including both endpoints. Return a new empty list if there is no match.",
    "lesson": "p-lists/current-candidate-and-best-answer",
    "examples": [
      "shortest-list"
    ],
    "support": "list",
    "firstCase": {
      "input": "List [7, 4, 3, 7, 4, 7]\nStart 4, end 7",
      "expected": "[4, 7]"
    }
  },
  {
    "id": "09-count-level",
    "title": "Count the nodes at one level",
    "group": "Trees and BSTs",
    "prompt": "Return the number of nodes exactly level edges from the root. The root is at level 0. An empty tree or a level beyond the last node gives 0.",
    "lesson": "p-trees/add-a-depth-or-height-condition",
    "examples": [
      "tree-levels"
    ],
    "support": "bst",
    "firstCase": {
      "input": "Insertion order [7, 4, 12, 3, 11]\nLevel 0",
      "expected": "1"
    }
  },
  {
    "id": "10-deep-leaves",
    "title": "Count leaves at or beyond a depth",
    "group": "Trees and BSTs",
    "prompt": "A leaf qualifies when it is at least pathLength edges from the root. Count the qualifying leaves. The root has depth 0 and an empty tree has no leaves.",
    "lesson": "p-trees/add-a-depth-or-height-condition",
    "examples": [
      "tree-levels"
    ],
    "support": "bst",
    "firstCase": {
      "input": "Insertion order [7, 4, 12, 3]\nMinimum depth 2",
      "expected": "1"
    }
  },
  {
    "id": "11-equal-bst",
    "title": "Check whether two BSTs match",
    "group": "Trees and BSTs",
    "prompt": "Return 1 if both trees have the same shape and the same key at every matching node, and 0 otherwise. Two empty trees match.",
    "lesson": "p-trees/compare-two-trees-or-collect-selected-keys",
    "examples": [
      "equal-tree"
    ],
    "support": "bst",
    "firstCase": {
      "input": "First insertion order [7, 4, 9]\nSecond insertion order [7, 9, 4]",
      "expected": "1"
    }
  },
  {
    "id": "12-unbalanced-nodes",
    "title": "Count unbalanced nodes in one walk",
    "group": "Trees and BSTs",
    "prompt": "A node is unbalanced if its child heights differ by more than 1. Count all such nodes. Use edge-count height, where an empty subtree has height −1. Try to get the count and heights in one walk.",
    "lesson": "p-trees/add-a-depth-or-height-condition",
    "examples": [
      "tree-balance"
    ],
    "support": "bst",
    "firstCase": {
      "input": "Insertion order [7, 5, 2]",
      "expected": "1"
    }
  },
  {
    "id": "13-minimum-gap",
    "title": "Find the closest keys at a BST level",
    "group": "Trees and BSTs",
    "prompt": "At the target level, find the smallest difference between any two keys. The root has level 0. Return 0 if there are fewer than two keys on the level.",
    "lesson": "p-trees/compare-two-trees-or-collect-selected-keys",
    "examples": [
      "tree-min-diff"
    ],
    "support": "bst",
    "firstCase": {
      "input": "Insertion order [7, 4, 12, 3, 5, 11, 20]\nLevel 2",
      "expected": "2"
    }
  },
  {
    "id": "14-tree-level-order",
    "title": "Traverse a tree in level order",
    "group": "Trees and BSTs",
    "prompt": "Write the node values to out one level at a time, left to right within each level. Return how many values you wrote. The caller provides enough room. Try the supplied Lab 04 queue, which holds node pointers.",
    "lesson": "p-trees/traverse-the-tree",
    "examples": [
      "tree-traversal"
    ],
    "support": "bst-queue",
    "firstCase": {
      "input": "Insertion order [7, 4, 12, 3, 11, 2]",
      "expected": "[7, 4, 12, 3, 11, 2]"
    }
  },
  {
    "id": "15-degree-gap",
    "title": "Find the largest in-degree and out-degree gap",
    "group": "Graph programming",
    "prompt": "Return the biggest absolute difference between a vertex’s incoming and outgoing edge counts. Use g->edges[source] to walk its outgoing list. Try to scan each edge once.",
    "lesson": "p-graphs/walk-an-adjacency-list",
    "examples": [
      "degree-lists"
    ],
    "support": "adj-list",
    "firstCase": {
      "input": "Vertices 0 through 2\nEdges 0 → 1, 0 → 2",
      "expected": "2"
    }
  },
  {
    "id": "16-day-trip",
    "title": "Find every permitted day-trip destination",
    "group": "Graph programming",
    "prompt": "A destination is allowed if you can get there on one standard road, one fast road, or two fast roads. Write each distinct destination in increasing vertex order, skip the start, and return how many entries you wrote.",
    "lesson": "p-graphs/read-a-matrix-and-fill-the-answer-array",
    "examples": [
      "day-trip"
    ],
    "support": "roads",
    "firstCase": {
      "input": "Vertices 0 through 4\nEdges 0–1 (STD), 0–2 (FAST), 2–3 (FAST)\nStart 0",
      "expected": "[1, 2, 3]"
    }
  },
  {
    "id": "17-bfs-distances",
    "title": "Implement BFS with the supplied queue",
    "group": "Graph programming",
    "prompt": "Fill distance[v] with the fewest edges from start to v in a directed graph. Use −1 for unreachable vertices and 0 for the start. Graph.h exposes the outgoing lists. Queue.h already gives you enqueue and dequeue.",
    "lesson": "p-graphs/bfs-with-the-course-queue",
    "examples": [
      "bfs"
    ],
    "support": "adj-list",
    "firstCase": {
      "input": "Vertices 0 through 4\nEdges 0 → 1, 0 → 2, 1 → 3\nStart 0",
      "expected": "[0, 1, 1, 2, -1]"
    }
  },
  {
    "id": "18-dfs-path",
    "title": "Find a path with recursive DFS",
    "group": "Graph programming",
    "prompt": "Return true if following outgoing arrows lets you go from start to target. A vertex can reach itself in zero edges. Handle cycles without revisiting the same vertices.",
    "lesson": "p-graphs/dfs-for-a-path-or-a-cycle",
    "examples": [
      "dfs"
    ],
    "support": "adj-list",
    "firstCase": {
      "input": "Vertices 0 through 3\nEdges 0 → 1, 1 → 2\nStart 0, target 2",
      "expected": "true"
    }
  },
  {
    "id": "19-reverse-bfs",
    "title": "Find who can reach a target",
    "group": "Graph programming",
    "prompt": "Fill distance[v] with the shortest directed distance from v to target, provided it is at most limit. Use −1 for anything beyond the limit or unreachable. The target has distance 0. This starter gives you a matrix and its adjacency check.",
    "lesson": "p-graphs/reachability-with-a-queue-or-recursion",
    "examples": [
      "reverse-bfs"
    ],
    "support": "directed",
    "firstCase": {
      "input": "Vertices 0 through 3\nEdges 1 → 0, 0 → 2, 3 → 1\nTarget 0, limit 1",
      "expected": "[0, 1, -1, -1]"
    }
  },
  {
    "id": "20-directed-cycle",
    "title": "Detect a directed cycle",
    "group": "Graph programming",
    "prompt": "Return true if any part of the graph contains a directed cycle. Handle graphs with several disconnected parts. A self-loop counts as a cycle.",
    "lesson": "p-graphs/dfs-for-a-path-or-a-cycle",
    "examples": [
      "cycle"
    ],
    "support": "directed",
    "firstCase": {
      "input": "Vertices 0 through 2\nEdges 0 → 1, 1 → 2, 2 → 0",
      "expected": "true"
    }
  },
  {
    "id": "21-recover-path",
    "title": "Recover a route from predecessors",
    "group": "Graph programming",
    "prompt": "Fill path in forward order from start to target and return its number of vertices. A predecessor of −1 means no parent. Return 0 if target cannot be reached. For start equal to target, write just start.",
    "lesson": "p-graphs/recover-the-route-from-predecessor-links",
    "examples": [
      "graph-path"
    ],
    "firstCase": {
      "input": "Predecessors [-1, 2, 0]\nStart 0, target 1",
      "expected": "[0, 2, 1]"
    }
  },
  {
    "id": "22-dijkstra",
    "title": "Implement Dijkstra’s algorithm",
    "group": "Extra practice · Weighted graphs",
    "prompt": "Fill distance and predecessor using the supplied weighted graph. Start at distance 0. Unreachable vertices keep INFINITY and predecessor −1. The source also has predecessor −1. All present edges have positive weights. Either scan for the next vertex or use any suitable priority structure allowed by the starter.",
    "lesson": "p-weighted/dijkstra-for-shortest-paths",
    "examples": [
      "dijkstra"
    ],
    "support": "weighted",
    "firstCase": {
      "input": "Vertices 0 through 3\nEdges 0–1 (7), 0–2 (2), 2–1 (3)\nStart 0",
      "expected": "distance [0, 5, 2, inf]; predecessor [-1, 2, 0, -1]"
    }
  },
  {
    "id": "23-prim",
    "title": "Build a minimum spanning tree with Prim",
    "group": "Extra practice · Weighted graphs",
    "prompt": "Start from vertex 0. Grow one tree using the cheapest eligible edge each time. You can use the supplied priority queue from Lab 08. Return a new graph with the same vertices and a minimum-weight spanning tree. Return NULL if the input is disconnected. Leave the input graph alone.",
    "lesson": "p-weighted/prim-to-grow-one-tree",
    "examples": [
      "prim"
    ],
    "support": "weighted",
    "firstCase": {
      "input": "Vertices 0 through 2\nEdges 0–1 (7), 0–2 (2), 1–2 (3)",
      "expected": "edges 2; weight 5; connected yes"
    }
  },
  {
    "id": "24-kruskal",
    "title": "Build a minimum spanning tree with Kruskal",
    "group": "Extra practice · Weighted graphs",
    "prompt": "Consider edges in order of increasing weight. Use the supplied priority queue to get that order, and check for a path before accepting each edge. Return a new graph with the same vertices and a minimum-weight spanning tree. Return NULL if the input is disconnected. Leave the input graph alone.",
    "lesson": "p-weighted/kruskal-to-join-separate-parts",
    "examples": [
      "kruskal"
    ],
    "support": "weighted",
    "firstCase": {
      "input": "Vertices 0 through 2\nEdges 0–1 (7), 0–2 (2), 1–2 (3)",
      "expected": "edges 2; weight 5; connected yes"
    }
  },
  {
    "id": "25-hash-frequencies",
    "title": "Count frequencies using the supplied map",
    "group": "Extra practice · Hash tables",
    "prompt": "Use the supplied HashTable ADT. Return a new table mapping each input value to its number of occurrences. The input integers for this drill are nonnegative. The caller will free the table.",
    "lesson": "p-hash/count-or-remember-values",
    "examples": [
      "hash-frequencies"
    ],
    "support": "hash",
    "firstCase": {
      "input": "Values [3, 5, 3, 3]\nLook up keys [3, 5, 8]",
      "expected": "size 2; counts [3, 1, 0]"
    }
  },
  {
    "id": "26-two-sum",
    "title": "Find two values that sum to a target",
    "group": "Extra practice · Hash tables",
    "prompt": "Return true if two different positions hold values that add to target. You can use the supplied hash table to remember earlier values. The array values in this drill are nonnegative.",
    "lesson": "p-hash/count-or-remember-values",
    "examples": [
      "hash-two-sum"
    ],
    "support": "hash",
    "firstCase": {
      "input": "Values [12, 6, 3, 3, 7, 8]\nTarget 6",
      "expected": "true"
    }
  },
  {
    "id": "27-tree-counts",
    "title": "Count all nodes and count just the leaves",
    "group": "Trees and BSTs",
    "prompt": "Write two recursive functions. Count every node in countNodes. Count only nodes with two missing children in countLeaves. An empty subtree contributes zero to both.",
    "lesson": "p-trees/counting-all-nodes-or-only-leaves",
    "examples": [
      "tree-counts"
    ],
    "support": "bst",
    "firstCase": {
      "input": "Insertion order [7, 4, 12, 3, 11]",
      "expected": "nodes 5; leaves 2"
    }
  },
  {
    "id": "28-tree-preorder",
    "title": "Collect the keys in pre-order",
    "group": "Trees and BSTs",
    "prompt": "Write root, left subtree, then right subtree to the supplied array. Return the number of keys written. You can use recursion or the supplied stack of node pointers.",
    "lesson": "p-trees/traverse-the-tree",
    "examples": [
      "tree-stack"
    ],
    "support": "bst-queue",
    "firstCase": {
      "input": "Insertion order [7, 4, 12, 3, 11, 2]",
      "expected": "[7, 4, 3, 2, 12, 11]"
    }
  },
  {
    "id": "29-nodes-not-in-cycle",
    "title": "Find the vertices outside directed cycles",
    "group": "Graph programming",
    "prompt": "For each vertex, write 0 if it lies on a directed cycle and 1 if it does not. A self-loop counts. A vertex that only leads to a cycle is outside it. Use GraphNumVertices and GraphIsAdjacent from Graph.h.",
    "lesson": "p-graphs/dfs-for-a-path-or-a-cycle",
    "examples": [],
    "support": "directed",
    "firstCase": {
      "input": "Vertices 0 through 3\nEdges 0 → 1, 1 → 2, 2 → 1, 2 → 3",
      "expected": "[1, 0, 0, 1]"
    }
  }
];
