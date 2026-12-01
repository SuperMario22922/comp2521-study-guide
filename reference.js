const REFERENCE = {
  theory: [
    ["Sorting", SORTING_REFERENCE],
    ["Trees", [
      ["BST", "Search for a key by choosing one side at a time.", "Go left for a smaller key and right for a bigger key. In a BST with distinct keys, every key in the left subtree is smaller and every key in the right subtree is bigger.", [["Search, Insert, Delete (height-balanced)", "`O(log n)`"], ["Search, Insert, Delete (worst case)", "`O(n)`"], ["Visit every node", "`O(n)`"], "`n` is the number of nodes."], "t-trees"],
      ["Tree traversals", "Visit all nodes in a particular order.", "Pre-order visits the root first. In-order visits it between left and right. Post-order visits it last. Level order visits one row at a time.", [["Traversal", "`O(n)`"], "In-order gives sorted keys in a BST."], "t-trees/tree-words-and-traversals"],
      ["Height-balanced tree", "Check if the tree is balanced at every node.", "Calculate `left height − right height`. If the result is `0`, `1`, or `−1`, the node is balanced. Anything else is unbalanced. An empty subtree has height `−1`. A leaf has height `0`.", [["Check the whole tree", "`O(n)`"], "Calculate heights from the leaves up."], "t-trees/height-balanced-trees"],
      ["AVL rotations", "Fix a BST when one side gets too tall.", "After inserting, find the lowest unbalanced node. Left-left needs a right rotation. Right-right needs a left rotation. For left-right or right-left, rotate the child first to straighten the bend, then rotate the unbalanced node.", [["Search, Insert, Delete", "`O(log n)` when heights are stored"], "An AVL tree stays at height `O(log n)`, so following a branch takes up to `O(log n)`.", ["Visit every node in key order", "`O(n)`"]], "t-trees/avl-cases"],
    ]],
    ["Graphs", [
      ["Adjacency matrix", "Use a table to check if two vertices are directly connected.", "The row is where the edge starts. The column is where it goes. An undirected edge appears in both directions.", [["Space", "`O(V²)`"], ["Check one edge", "`O(1)`"]], "t-graphs/choose-a-representation"],
      ["Adjacency list", "List the neighbours you can go to from each vertex.", "Each entry stores the neighbour's number and, if needed, the edge weight.", [["Space", "`O(V + E)`"], ["Check one edge", "Scan the starting vertex’s list."]], "t-graphs/choose-a-representation"],
      ["Edge array", "Store the edges directly. Useful when there are very few edges.", "For each edge, save its two endpoints and its weight if it has one.", [["Space for the edges", "`O(E)`"], ["Find one edge", "`O(E)` in an unsorted array"]], "t-graphs/choose-a-representation"],
      ["BFS", "Find a path that uses the fewest edges from a starting vertex.", "Explore vertices one edge away, then two edges away, then three. Add each new vertex to a queue and mark it as visited as soon as you add it.", [["Adjacency List", "`O(V + E)`"], ["Adjacency Matrix", "`O(V²)`"], "Save each vertex’s parent to rebuild the path."], "t-graphs/bfs-and-dfs"],
      ["DFS", "Explore which vertices you can reach. You can also use it to check for cycles.", "Follow one branch as far as you can, then go back and try the others. Mark each vertex as you reach it.", [["Adjacency List", "`O(V + E)`"], ["Adjacency Matrix", "`O(V²)`"]], "t-graphs/depth-first-walk"],
      ["Cycle checking", "Use DFS to check for a cycle.", "Directed graph: look for an edge back to a vertex you’re still exploring. Undirected graph: look for an edge to a visited neighbour other than the vertex you came from.", [["Adjacency List", "`O(V + E)`"]], "t-graphs/depth-first-walk"],
      ["Euler path", "Use every edge exactly once.", "In an undirected graph, check that all vertices with edges are connected. With `0` or `2` odd-degree vertices, there is an Euler path.", [["Check with adjacency lists", "`O(V + E)`"]], "t-graphs/components-euler-paths-and-hamiltonian-paths"],
      ["Euler circuit", "Use every edge exactly once and return to the start.", "In an undirected graph, check that all vertices with edges are connected. With `0` odd-degree vertices, there is an Euler circuit.", [["Check with adjacency lists", "`O(V + E)`"]], "t-graphs/components-euler-paths-and-hamiltonian-paths"],
      ["Hamiltonian path", "Follow edges and visit every vertex exactly once.", "If the route you’re trying needs a repeat, try a different route. There’s no Hamiltonian path if every route that reaches all vertices needs a repeat.", [["Try every possible order", "`O(V!)`"]], "t-graphs/hamiltonian-paths-and-cycles"],
      ["Hamiltonian circuit", "Same rule as a Hamiltonian path, plus one final edge back to the start.", "The starting vertex is the only one written twice, once at the beginning and once at the end. For example, `A → B → C → A`.", [["Try every possible order", "`O(V!)`"]], "t-graphs/hamiltonian-paths-and-cycles"],
      ["Warshall", "Work out which vertices can reach which others.", "Start with the adjacency matrix. Pick one vertex as a stopover. If the start can reach that stop and the stop can reach the destination, mark the pair as reachable. Check every pair before moving to the next stopover.", [["Time", "`O(V³)`"], ["Space", "`O(V²)`"]], "t-paths/warshalls-transitive-closure"],
      ["Dijkstra", "Find the cheapest paths from one starting vertex. Edge weights must be nonnegative.", "Start with cost 0 at the start and infinity everywhere else. Pick the unfinished vertex with the lowest cost so far. Add its cost to each outgoing edge’s weight. Save a neighbour’s new cost if it’s cheaper. Mark the picked vertex as finished and repeat.", [["Scan for the next vertex", "`O(V²)`"], ["Priority queue (lecture analysis)", "`O(E + V log V)`"]], "t-paths/dijkstra-from-a-single-source"],
      ["Kruskal", "Build a minimum spanning tree (MST) by connecting all vertices for the lowest total cost.", "Sort the edges by weight. Start with no edges. Add edges from cheapest to most expensive, skipping any edge that would create a cycle. Stop after adding `V − 1` edges.", [["Check for cycles with adjacency lists", "`O(VE)`"]], "t-mst/kruskal"],
      ["Prim", "Build a minimum spanning tree (MST) by growing one tree.", "Start at any vertex. Pick the cheapest edge with one end in the tree and one end outside it. Add that edge and its new vertex. Repeat until every vertex is in the tree.", [["Scan the edge set", "`O(VE)`"], ["Fibonacci heap", "`O(E + V log V)`"]], "t-mst/prim"],
    ]],
    ["Heaps", [
      ["Heap layout", "Keep the highest-priority item at the root.", "The course’s priority-queue heap starts at index 1. For index `i`, the children are `2*i` and `2*i + 1`. The parent is `i / 2` rounded down.", [["Find an arbitrary key", "`O(n)` worst case"]], "t-heaps/heap-shape-and-array-indices"],
      ["Peek", "Look at the highest-priority item.", "Read the heap root.", [["Peek", "`O(1)`"]], "t-heaps/heap-shape-and-array-indices"],
      ["Push / Fix Up", "Add an item to the heap.", "Put it in the next free slot. Swap it with its parent while it has higher priority than the parent.", [["Worst case", "`O(log n)`"]], "t-heaps/insert-and-remove"],
      ["Pop / Fix Down", "Remove the highest-priority item.", "Move the last item into the root’s slot and shrink the heap by one. Swap the moved item with its highest-priority child while that child has higher priority.", [["Worst case", "`O(log n)`"]], "t-heaps/insert-and-remove"],
      ["Build a heap", "Turn an array into a heap.", [
        ["Repeated push", "starts with an empty heap array, then adds values one at a time and performs fix-ups constantly."],
        ["Bottom-up", "starts with an existing array of values, and then performs fix-downs constantly to make it into a heap."],
      ], [["Bottom-up", "`O(n)`"], ["Repeated push", "`O(n log n)` worst case"]], "t-heaps/heap-sort"],
      HEAPSORT_REFERENCE,
    ]],
    ["Hash tables", [
      ["Load factor", "Measure how many values there are per slot on average.", "Divide the total number of values by the number of slots. If you have 6 values to be added to an empty table with 8 slots, the load factor after adding them is `6 ÷ 8 = 0.75`.", ["`α = stored values ÷ slots`", "With separate chaining, the load factor can be greater than 1."], "t-hash/hashing-and-load-factor"],
      ["Separate chaining", "Store multiple keys at one slot using a linked list.", "Use the hash to find the slot. Insert or look up the key in that slot’s list.", [["Expected lookup", "`O(1 + α)` when the hash spreads keys evenly"], ["Worst", "`O(n)`"], "Load factor (alpha): `α = stored values ÷ slots`.", "The `1` is for finding the slot. `α` is how many values a slot’s list holds on average."], "t-hash/hashing-and-load-factor"],
      ["Linear probing", "Find another slot if a key's first hash table slot is taken.", "Try each next slot in order, wrapping at the end. During a search, keep going past a slot marked deleted.", [["Expected", "`O(1)` with good hashing and a low load"], ["Worst", "`O(M)` for M slots"]], "t-hash/linear-probing-and-deletion"],
      ["Double hashing", "Use a second hash to decide how far to jump after a collision.", "A step of 2 in a table of size 6 only reaches half the slots. Use a nonzero step that shares no factor bigger than 1 with the table size.", "Time depends on how many slots you have to try.", "t-hash/double-hashing-and-resizing"],
    ]],
    ["Tries", [
      ["Trie", "Store words by their letters so words with the same beginning share a path.", "Follow one edge for each letter. A mark at the last node says whether the letters form a stored word.", [["Lookup", "`O(word length)` when each letter directly indexes a child slot"]], "t-tries"],
    ]],
    ["Big O and ADTs", [
      ["Big O and best/worst", "Describe how fast the work grows as the input gets bigger.", "Count how often a step runs and how much each run costs. For best and worst case, compare inputs of the same size.", [["Halve the input each step", "`O(log n)`"], ["`1 + 2 + … + n` steps", "`O(n²)`"]], "t-basics"],
      ["ADT and opaque structs", "Use the functions supplied in the header.", "If the header hides the struct’s fields, you can call its functions, such as `GraphNumVertices(g)`. You can use `g->nV` directly when the header exposes that field.", "The way each function is written determines its cost.", "t-adts/interface-and-implementation"],
      ["Stack and queue", "A stack takes the newest item first. A queue takes the oldest first.", "Use a stack to undo the last action or a queue to handle items in arrival order.", [["Add or remove", "`O(1)` in a standard linked implementation"]], "t-adts/stack-and-queue"],
    ]],
  ],
  programming: [
    ["C and debugging", [
      ["Where to write", "Write your answer in the question's .c file.", "Read the .h file to see the types and functions you can use. Read the supplied .c helpers if you need to see what they do.", "Keep the given function signature and follow the question's rules.", "p-start"],
      ["Test one case", "Run a small test to see exactly where your output goes wrong.", "Run make and give the supplied tester an input you can work out by hand. Compare the expected and actual output.", "If it hangs, check that every loop moves forward or ends.", "p-practice"],
    ]],
    ["Linked lists", [
      ["Moving a list pointer", "Move to the next node with `curr = curr->next`.", "To actually change which node comes next, write to `curr->next`, for example `curr->next = added`.", "Check curr is not NULL before using `->`.", "p-pointers/read-walk-and-free-safely"],
      ["Allocate and own", "Make a new list with ListNew() and a new node with newNode(value), if they're supplied.", "ListNew() gives you an empty list. Link each new node into it so you can reach it from first.", ["Free your temporary allocations when done.", "Leave the input’s nodes for its owner to free."], "p-pointers"],
      ["Append to a list with a tail", "Add a new node to the end of the list.", "If the list is empty, point first at it. Otherwise, set the old last node's next to it. Then point last at the new node.", [["Append with a tail pointer", "`O(1)`"]], "p-pointers/example-append-value"],
      ["Compare adjacent nodes", "Check a node and the one right after it, for example to count rises.", "Make sure both `curr` and `curr->next` exist before reading their values. Move one node forward each time.", [["Time", "`O(n)`"], "Try empty and one-node lists."], "p-lists/example-list-walk"],
      ["Merge two sorted lists", "Build one sorted list containing the items from both inputs.", "Take the smaller next value and move forward only in the list it came from. Copy the leftovers when one list runs out.", [["Merge with `O(1)` append", "`O(n + m)`"], "Keep both values when they tie."], "p-lists/example-merge-ordered"],
      ["Best run or sublist", "Find the longest run or shortest matching range while you scan a list.", "Keep the start and length of the run you’re checking. When you have a valid run, compare its length with your best so far. Save it if it’s better.", [["Time in these examples", "`O(n)`"], "Keep an earlier tie if the question asks for the first."], "p-lists/current-candidate-and-best-answer"],
      ["Recursive append", "Join one list onto the end of another using recursion.", "An empty first list returns the second. Otherwise, set `first->next` to the result of appending to the rest of the first list, then return first.", [["Time", "`O(n)` for n nodes in the first list"], "Reuse nodes only when allowed."], "p-lists/example-append-recursive"],
    ]],
    ["Trees", [
      ["Count tree nodes or leaves", "Use recursion to count nodes or just leaves.", "Return 0 for `NULL`. Get the count from the left child and the right child. Add 1 for the current node when counting all nodes, or only when it has no children if counting leaves.", [["Time", "`O(n)`"], ["Stack space", "`O(n)` worst case, `O(log n)` on a height-balanced tree"]], "p-trees/example-tree-counts"],
      ["Depth cutoff and height", "Depth says how far a node is from the root. Height says how far it is from its deepest leaf.", "For depth, start at 0 and add 1 going down. For height, return 1 plus the larger child height going back up.", [["Height of NULL", "−1 when counting edges"], "Check whether the question asks for an exact depth or a minimum."], "p-trees/add-a-depth-or-height-condition"],
      ["Compare BSTs", "Check whether two trees have the same shape and the same values in the same places.", "Two missing nodes match. One missing node fails. For two present nodes, compare the values and check both pairs of children.", [["Time", "`O(n + m)` upper bound"]], "p-trees/example-equal-tree"],
      ["Closest keys at a level", "Find the smallest gap between keys at a given depth.", "Visit that depth from left to right so the BST keys come out sorted. Keep the previous key and the smallest gap so far.", [["Time", "`O(n)`"], "For sample minDiff, fewer than two keys gives 0."], "p-trees/example-tree-min-diff"],
    ]],
    ["Graphs", [
      ["Count degrees", "Count the edges that go out of or into each vertex.", "For an edge `0 → 2`, add one to the outgoing count for 0 and one to the incoming count for 2.", [["Scan outgoing lists once", "`O(V + E)`"]], "p-graphs/example-degree-lists"],
      ["Fill an output array", "Write the vertices that meet the question's rule.", "Mark qualifying vertices as you find them. Then copy each marked vertex into the output once.", "Check the required order, whether the start counts, and what to return.", "p-graphs/read-a-matrix-and-fill-the-answer-array"],
      ["Read a road matrix", "Find the places you can visit on a day trip in sample dayTrip.", "A place qualifies if you can get there by one standard road, one fast road, or two fast roads.", "For two fast roads, check `start → middle` and `middle → destination`.", "p-graphs/example-day-trip"],
      ["Reach target with BFS", "Find which vertices can get to a target within a given number of edges.", "Start at the target and follow arrows backwards. A queue lets you find vertices one edge away, then two, and so on. Mark each vertex when you add it.", "Stop exploring from vertices that are already at the distance limit.", "p-graphs/example-reverse-bfs"],
      ["BFS with the course queue", "Find the shortest distance in edges from one start.", "Set each neighbour’s distance before you enqueue it. Each vertex enters once.", [["Adjacency List", "`O(V + E)`"]], "p-graphs/example-bfs"],
      ["DFS to answer reachability", "Check if you can get from a start to a destination.", "Mark the current vertex, then try its unvisited neighbours one by one. If any branch finds the destination, the answer is yes.", [["Adjacency List", "`O(V + E)` if you visit the whole graph"]], "p-graphs/example-dfs"],
    ]],
    ["Weighted graphs", [
      ["Dijkstra", "Find the cheapest paths from one start.", "Pick the closest unfinished vertex. Try taking each of its edges and update any distance that improves.", [["Adjacency Matrix", "`O(V²)` in the worked version"], "Lab 08 uses positive edge weights."], "p-weighted/example-dijkstra"],
      ["Prim", "Build a minimum spanning tree by growing one connected tree.", "Grab the cheapest queued edge that leads to a new vertex. Add that vertex and queue its outgoing edges.", ["The example uses the Lab 08 priority queue.", "Stop after accepting `V − 1` edges."], "p-weighted/example-prim"],
      ["Kruskal", "Build a minimum spanning tree from the cheapest edges that don’t form a cycle.", "Take edges from the priority queue, cheapest first. Use DFS on the edges you’ve already added to see if the new edge’s ends are connected. If they are, skip the edge.", ["Queue each undirected edge once.", "Stop after accepting `V − 1` edges."], "p-weighted/example-kruskal"],
    ]],
    ["Hash tables", [
      ["Hash table frequency counts", "Store how many times each value appears.", "Use the value as the key. Read the old count with default 0, then insert the updated count.", "Uses the Lab 09 HashTable ADT.", "p-hash/example-hash-frequencies"],
    ]],
    ["Optional sorting code", [
      ["Basic array sorts", "Sort by finding a minimum, swapping neighbours, or inserting into a sorted prefix.", "Work through the code for selection, bubble-up, and insertion on the same small array.", "See the theory reference for time, stability and adaptiveness.", "p-sorts/selection-bubble-up-and-insertion"],
      ["Array merge and partition", "Write the key step in mergesort or quicksort.", "Merge two sorted runs into temporary storage. For quicksort, partition around a pivot and keep it out of both recursive calls.", "Full C examples for top-down mergesort and first-pivot quicksort.", "p-sorts/merge-sort-and-quicksort"],
    ]],
  ],
};

