const THEORY = [
  lesson("t-snippets", "Theory snippets", "", [
    section("Simple Tips", `
      <h3>Print all uppercase letters</h3>
      <p><code>echo {A..Z}</code></p>
      <h3>Print all lowercase letters</h3>
      <p><code>echo {a..z}</code></p>
      <h3>Perform mod in python</h3>
      <p>You can use <code>python</code> in the exam to find remainders for example:</p>
      <p><code>5 % 2</code></p>`),
    section("AVL balance factor and rotations", `
      <h3>Balance Factor</h3>
      <p><math display="block"><mi>BF</mi><mo>=</mo><mi>height</mi><mo>(</mo><mtext>left</mtext><mo>)</mo><mo>−</mo><mi>height</mi><mo>(</mo><mtext>right</mtext><mo>)</mo></math></p>
      <div class="table-scroll">
        <table aria-label="Balance factor">
          <thead>
            <tr><th scope="col">Balance factor</th><th scope="col">Meaning</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row"><math><mi>BF</mi><mo>&gt;</mo><mn>1</mn></math></th><td>Unbalanced, left-heavy</td></tr>
            <tr><th scope="row"><math><mi>BF</mi><mo>&lt;</mo><mo>−</mo><mn>1</mn></math></th><td>Unbalanced, right-heavy</td></tr>
            <tr><th scope="row"><math><mi>BF</mi><mo>=</mo><mo>−</mo><mn>1</mn><mo>,</mo><mn>0</mn><mo>,</mo><mn>1</mn></math></th><td>Balanced</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Rotation Cases</h3>
      <p>Start at the <strong>first unbalanced node when working upwards from the inserted node</strong>. Follow the first two directions towards the inserted node to determine the case.</p>
      <div class="table-scroll">
        <table aria-label="Rotation cases">
          <thead>
            <tr><th scope="col">Case</th><th scope="col">Required rotation(s)</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">LL (Left-Left)</th><td>Right at unbalanced node</td></tr>
            <tr><th scope="row">RR (Right-Right)</th><td>Left at unbalanced node</td></tr>
            <tr><th scope="row">LR (Left-Right)</th><td>Left at left child, then right at unbalanced node</td></tr>
            <tr><th scope="row">RL (Right-Left)</th><td>Right at right child, then left at unbalanced node</td></tr>
          </tbody>
        </table>
      </div>`),
    section("How to check Euler and Hamiltonian", `
      <h3>Euler</h3>
      <p>Use every edge exactly once. A circuit also ends where it started.</p>
      <p>For an undirected graph, first check that all vertices with edges are connected to each other. Then count the vertices with odd degree.</p>
      <div class="table-scroll">
        <table>
          <thead>
            <tr><th scope="col">Odd-degree vertices</th><th scope="col">Euler path</th><th scope="col">Euler path (NOT a circuit)</th><th scope="col">Euler circuit</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row">0</th><td><span aria-hidden="true">✅</span> Yes</td><td><span aria-hidden="true">❌</span> No</td><td><span aria-hidden="true">✅</span> Yes</td></tr>
            <tr><th scope="row">2</th><td><span aria-hidden="true">✅</span> Yes</td><td><span aria-hidden="true">✅</span> Yes</td><td><span aria-hidden="true">❌</span> No</td></tr>
            <tr><th scope="row">Anything else</th><td><span aria-hidden="true">❌</span> No</td><td><span aria-hidden="true">❌</span> No</td><td><span aria-hidden="true">❌</span> No</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Hamiltonian</h3>
      <p><strong>Hamiltonian Path:</strong> Check if you can visit every vertex in the graph using each vertex exactly once</p>
      <p><strong>Hamiltonian Circuit:</strong> Check if you can visit every vertex in the graph using each vertex exactly once <strong>AND</strong> return to the starting vertex</p>`),
    section("Sums for counting loop iterations", `
      <div class="table-scroll">
        <table class="formula-table">
          <thead>
            <tr><th scope="col">Sum</th><th scope="col">Equation</th><th scope="col">Complexity</th></tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row"><math><mn>0</mn><mo>+</mo><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mo>⋯</mo><mo>+</mo><mo>(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo>)</mo></math></th>
              <td><math><mfrac><mrow><mi>n</mi><mo>&#x2062;</mo><mo>(</mo><mi>n</mi><mo>−</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></mfrac></math></td>
              <td><math><mi>O</mi><mo>(</mo><msup><mi>n</mi><mn>2</mn></msup><mo>)</mo></math></td>
            </tr>
            <tr>
              <th scope="row"><math><mn>1</mn><mo>+</mo><mn>2</mn><mo>+</mo><mn>3</mn><mo>+</mo><mo>⋯</mo><mo>+</mo><mi>n</mi></math></th>
              <td><math><mfrac><mrow><mi>n</mi><mo>&#x2062;</mo><mo>(</mo><mi>n</mi><mo>+</mo><mn>1</mn><mo>)</mo></mrow><mn>2</mn></mfrac></math></td>
              <td><math><mi>O</mi><mo>(</mo><msup><mi>n</mi><mn>2</mn></msup><mo>)</mo></math></td>
            </tr>
          </tbody>
        </table>
      </div>`),
    section("When the input doubles", `
      <ul>
        <li><code>O(n)</code> gives exactly twice the time if time is proportional to <code>n</code>.</li>
        <li><code>O(n log n)</code> gives a little more than twice the time for large inputs.</li>
      </ul>`, "", null, "log-n-vs-n-log-n"),
  ]),
  lesson("t-basics", "Recursion and Big O",
    "Start by counting work on a tiny input. Then ask how that work grows when the input gets bigger.", [
    section("What a recursive call means", `
      <p>A recursive function calls itself on a smaller version of the problem. A <strong>base case</strong> returns an answer right away. The recursive case uses an answer from a smaller input.</p>
      <p>To count a list starting at <code>4</code>, ask how many nodes come after <code>4</code>, then add one. At <code>NULL</code>, return zero. Each suspended call gets its own answer when the call below it returns.</p>
      <p>Each unfinished call uses stack space. A list of <var>n</var> nodes takes <code>O(n)</code> time by iteration or by this recursion. The recursive version uses <code>O(n)</code> stack space. A loop needs only a few variables here.</p>`, "recursion", quiz(
      "What does the empty list contribute to a recursive node count?", ["0", "1", "The previous count"], 0, "There is no node at NULL. The caller adds its own one.")),
    section("Count the operation the question gives you", `
      <p><strong><code>O(n)</code></strong> means the work grows at most linearly with the input size, ignoring constant factors and smaller terms. In an exam, give the tightest Big O that describes the case you were asked about.</p>
      <ul><li>One pass over <var>n</var> items gives <code>O(n)</code>. Two separate passes still give <code>O(n)</code>.</li><li>Doing <var>n</var> steps for each of <var>n</var> items gives <code>O(n²)</code>.</li><li>When one loop sits inside another, add up how many times the inner loop repeats for each value of the outer loop’s counter. Doing 0 steps, then 1, then 2, up through <code>n−1</code> adds up to <code>O(n²)</code>.</li><li>If each of those steps costs <code>O(n)</code>, multiply by that cost to get <code>O(n³)</code>.</li></ul>
      <p>Best and worst case compare <strong>inputs of the same size</strong>. A fixed loop may do the same work for all inputs. An early return can change that.</p>`, "loop-work", quiz(
      "A loop runs n times. Each time, the code inside it costs `O(n)`. What is the total cost in Big O?", ["`O(n)`", "`O(log n)`", "`O(n²)`"], 2, "Multiply the number of runs by the cost of one run.")),
    section("Halving, subtracting, and faster machines", `
      <p><strong>Binary search</strong> checks the middle of a sorted array. Keep only the half that could still contain the key. Halving gives <code>O(log n)</code> checks. On a first-midpoint match it takes <code>O(1)</code>.</p>
      <p>Two halves and <code>O(n)</code> work across each level gives <code>O(n log n)</code>. A size-4 base case plus a subproblem of size <code>n−4</code> and <code>O(n)</code> splitting work gives <code>O(n²)</code> because the costs go <code>n</code>, <code>n−4</code>, <code>n−8</code>, and so on.</p>
      <p>For a runtime proportional to <code>2ⁿ</code>, doubling the hardware speed buys one more item. A machine 10,000 times faster than one that handles 10 items has a budget of <code>10,000 × 2¹⁰</code>. Compare powers of two, and round the exponent down. Here it can handle 23 items.</p>
      <p>From slower-growing to faster-growing, common bounds are <code>O(1)</code>, <code>O(log n)</code>, <code>O(n)</code>, <code>O(n log n)</code>, <code>O(n²)</code>, <code>O(2ⁿ)</code>, and <code>O(n!)</code>.</p>`, "binary"),
  ]),
  lesson("t-sorts", "Sorting from scratch",
    "Each sort gets a worked trace. Watch what happens to the array and what one pass guarantees before trying the checks.", [
    section("Keys and ties", `
      <p>The <strong>key</strong> is the part you compare. If you sort student records by mark, students with the same mark have equal keys. A <strong>stable</strong> sort leaves those students in their original relative order.</p>
      <p>Mark tied values as <code>4a</code> and <code>4b</code> when you trace. If the output reverses them, you have proof that run was unstable. One run that kept them in order can still be produced by an unstable algorithm.</p>
      <p><strong>Adaptive</strong> means the algorithm uses order that is already in the input to do less work. An <strong>in-place</strong> sort rearranges the original array without a temporary array. Recursive sorts can still use stack space. Answer for the version in the question.</p>`),
    section("Selection sort", `
      <p>Look through the unsorted part for the smallest key. Swap it into the first free position on the left. Then leave that position alone.</p>
      <p>The scans do roughly <code>n + (n−1) + …</code> comparisons even on sorted input. That is <code>O(n²)</code>. Ordinary array selection sort uses <code>O(1)</code> extra space. A swap across a range can jump one equal key over another.</p>`, "selection", quiz(
      "After one selection sort pass, what is guaranteed?", ["The first slot contains the smallest key", "The entire array is sorted", "The largest key is at the end"], 0, "Selection picks the smallest remaining item and fixes the next position on the left.")),
    section("Bubble sort", `
      <p>Compare neighbours and swap if the left key is bigger. UNSW’s <strong>bubble-up</strong> variant scans left to right. The biggest remaining key can swap several times in the same pass and ends up on the right.</p>
      <p>After each pass, shrink the unsorted part by one. The manual stops after a pass with no swaps, so a sorted array takes <code>O(n)</code>. The worst case is <code>O(n²)</code>. Strict out-of-order swaps keep equal keys in their original order.</p>
      <p>If the question asks for a right-to-left scan, it instead moves the smallest remaining value to the left. Trace the direction given in the question.</p>`, "bubble"),
    section("Insertion sort", `
      <p>Treat the first item as a sorted part of length one. Lift out the next item, slide larger items one slot right, and put the item into the hole. The sorted prefix grows by one.</p>
      <p>A sorted array needs a quick check for each item, so <code>O(n)</code> best. On reverse-sorted input, the new item can travel all the way to the front each time, giving <code>O(n²)</code>. Shift strictly larger items for stability.</p>`, "insertion", quiz(
      "Which version takes `O(n)` on sorted input?", ["Ordinary selection sort", "Insertion sort", "Standard bottom-up mergesort"], 1, "Every new item is already where it belongs, so there are no long shifts.")),
    section("Merge sort, both ways", `
      <p><strong>Merge</strong> two sorted parts by comparing their first unconsumed items. Take the smaller, advance only that part, and copy any leftovers. Take from the left on a tie to keep it stable.</p>
      <p><strong>Top-down</strong> starts with the whole array. It splits it and finishes sorting the left half first, then the right half, then merges the two. <strong>Bottom-up</strong> starts with one item per group. It merges neighbouring groups across the whole array, starting with size 1, then 2, then 4, and so on. A short final group is fine.</p>
      <p>Both examples start with <code>[4, 2, 1, 3, 7]</code>. The top-down walkthrough draws all the splits upfront so you can see which groups belong together. Follow the merge order to see which groups the recursive code finishes first.</p>
      <p>Each level or pass processes <code>O(n)</code> items. There are <code>O(log n)</code> levels or passes. Array merge uses <code>O(n)</code> extra storage. Linked-list merge can reconnect nodes when the contract permits changing the input.</p>`, ["merge-top-down", "merge"]),
    section("Quick sort and the pivot", `
      <p>Pick a pivot. <strong>Partition</strong> the range so keys smaller than the pivot are on its left and larger keys are on its right. Equal keys depend on the given code. Then sort the two sides, excluding the pivot in the course version.</p>
      <p><strong>Naïve</strong> uses the first value of the current part. <strong>Median-of-three</strong> picks the middle value of the first, middle and last values. The lecture code rearranges those three slots to put the pivot first, then uses the same partition as naïve quicksort.</p>
      <p>Scan inwards from both sides. The left scan skips values at most the pivot. The right scan skips values at least the pivot. When they meet, use that slot for the pivot swap if its value is at most the pivot. Otherwise use the slot just to its left.</p>
      <p>Both examples use <code>[4, 7, 8, 2, 1, 6]</code>. The <strong>Index</strong> row counts the slots from 0. Orange shows the values the step is working on. Green marks values already in their final slots.</p>
      <p>Balanced splits cost <code>O(n log n)</code>. If a pivot repeatedly leaves almost everything on one side, work can reach <code>O(n²)</code>, even with median-of-three.</p>`, ["quick", "quick-median-of-three"]),
    section("LSD radix sort", `
      <p><strong>LSD radix</strong> sorts by the rightmost digit first. Read the current order into buckets and gather the buckets in digit order. Keep items in arrival order inside each bucket. Repeat one digit to the left. Pad nonnegative integers on the left with zeros and words on the right with a low padding symbol if needed.</p>
      <p>One pass costs <code>O(n + R)</code> for <var>R</var> buckets and <var>n</var> keys. With <var>d</var> digit passes, the time is <code>O(d(n + R))</code> and reusable bucket storage is <code>O(n + R)</code>. Fixed-width keys with a small alphabet are a natural fit. Comparison sorts can work with general comparable keys.</p>
      <p>Any comparison sort requires at least a constant times <code>n log n</code> comparisons on some inputs. There are <code>n!</code> possible orderings to distinguish, and each comparison gives at most two branches. Radix uses the symbols as bucket indices.</p>
      <p>See <a href="#t-heaps/heap-sort">heapsort in the heap lesson</a> to finish the main sorting set. The <a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/dsa-manual#sorting">exam manual’s sorting section</a> gives the main implementations.</p>`, "radix", quiz(
      "Why must each LSD radix pass be stable?", ["To preserve the order found by the earlier digits when the current digit ties", "To make the bucket count smaller", "To choose the first key as a pivot"], 0, "Earlier passes have already sorted the less significant digits. Keeping arrival order preserves that work."), "radix-counting-bucket-and-shell-sort"),
  ]),
  lesson("t-adts", "Stacks, queues, sets, and ADTs",
    "An ADT tells you what operations you can use. The implementation decides how they work and what they cost.", [
    section("Interface and implementation", `
      <p>The header gives the public operations and types. A client calls those operations. If a header only declares <code>struct graph</code> without listing its fields, the client cannot use <code>g-&gt;edges</code>. Use the supplied graph operations. If the question exposes the struct, follow that layout.</p>
      <p>A list is a sequence. A set holds distinct items and supports membership. A map associates keys with values. A counter is a map where the value records a frequency.</p>
      <p>When choosing a data structure, name the operations the question uses often. Compare their costs and justify the trade-off. For example, an ordered array supports binary search, but inserting into the middle can shift <code>O(n)</code> items.</p>`, "", quiz(
      "A client can see only an incomplete struct graph type in Graph.h. How should it add an edge?", ["Use the provided GraphInsertEdge-style operation", "Write to g->edges directly", "Assume the graph is an array"], 0, "The representation is hidden from that client. The interface operations work with it.")),
    section("Stack and queue", `
      <p>A <strong>stack</strong> gives you the last item put in, first. Use push, pop, or peek. Recursion uses a call stack. A stack can also hold positions for undo, matching brackets, or iterative DFS.</p>
      <p>A <strong>queue</strong> gives you the first item put in, first. Add at the back and take from the front. BFS uses this order. A linked queue needs front and back pointers to do both updates in <code>O(1)</code>.</p>
      <p>The slides also show an array queue that tracks the front index and the number of items. It adds at the back and advances the front when taking an item out.</p>`, "stack-queue"),
  ]),
  lesson("t-trees", "Trees, BSTs, and AVL",
    "Start with the shape. Then add the search-order rule, and finally the rules that keep the tree short.", [
    section("Tree words and traversals", `
      <p>The root is the top node. A leaf has no children. <strong>Depth</strong> counts edges from the root to a node. <strong>Height</strong> is the longest edge count from a node down to a leaf. In the edge-count convention, a leaf has height 0 and an empty tree has height −1.</p>
      <p>A binary tree has up to two children per node. In a <strong>BST</strong> with distinct keys, <em>every</em> key on the left is smaller and every key on the right is larger, at every node.</p>
      <ul><li>Pre-order visits the root, then left, then right.</li><li>In-order visits left, then the root, then right. In a BST this gives sorted keys.</li><li>Post-order visits left, then right, then the root. Use it when a parent needs results from its children first.</li><li>Level order visits each row in turn using a queue.</li></ul>
      <p>Visiting the whole tree takes <code>O(n)</code> time for <code>n</code> nodes. Recursive depth-first traversal uses <code>O(n)</code> stack space in the worst case because the tree can be a chain. On a height-balanced tree, it uses <code>O(log n)</code> stack space. Level order can hold an entire wide level.</p>`, "traversals"),
    section("Height-balanced trees", `
      <p>A tree is <strong>height-balanced</strong> if, at <strong>every node</strong>, the left and right subtree heights differ by at most 1.</p>
      <p>For each side, count edges from that child down to its deepest leaf. An empty side has height −1. A child that is a leaf has height 0. A gap of 0 or 1 is fine. A gap of 2 or more makes that node unbalanced.</p>
      <p>Check the nodes below the root too. For a coding exercise on this rule, try <a href="#p-trees/drill-12-unbalanced-nodes">counting unbalanced nodes</a>.</p>`, "height-balance"),
    section("Search, insert, delete, and join", `
      <p>Search, insert, and delete take <code>O(n)</code> in the worst case, where <code>n</code> is the number of nodes. At each node, compare keys and follow one branch. A BST shaped like a chain can make you follow all <code>n</code> nodes.</p>
      <p>In a height-balanced tree, a branch contains at most <code>O(log n)</code> nodes, so search, insert, and delete take <code>O(log n)</code>.</p>
      <p>Insert at the missing child you reach. Deleting a leaf leaves an empty pointer. With one child you can return that child as the new subtree root. With two children, one option is to replace the key with the smallest key on the right, then remove that old copy. The manual also shows joining the two subtrees by promoting the right subtree’s minimum.</p>
      <p>For rank questions, the number of nodes on the left gives the root’s zero-based in-order position inside its subtree. Compare the requested rank to that size when choosing a branch.</p>`, "bst", quiz(
      "Which item can replace a deleted BST node with two children?", ["The minimum key in its right subtree", "Any leaf", "The maximum key anywhere in its right subtree"], 0, "The smallest key on the right is the in-order successor.")),
    section("Rotations and balancing", `
      <p>A right rotation brings the left child up. The old root becomes its right child. Move the promoted node’s old right subtree to the old root’s left. A left rotation mirrors those moves. The in-order sequence stays the same.</p>
      <p>For a question that rotates a node toward the root, draw the new local root each time and reconnect its parent. To partition a BST by rank, locate the node by subtree sizes and rotate it up as the calls return.</p>
      <p>Root insertion first puts the new key in the usual BST position. Then rotate it up one level at a time. Randomised insertion occasionally chooses root insertion to reduce dependence on the order the keys arrive in.</p>
      <p>Global rebalancing rotates the median key to the root, then repeats on each subtree. Periodic rebalancing does this after a set number of insertions. AVL trees repair the shape locally.</p>`, "rotation"),
    section("AVL cases", `
      <p>An AVL tree is a <a href="#t-trees/height-balanced-trees">height-balanced</a> BST. Insert like a BST, update heights on the way back, and use rotations where needed.</p>
      <div class="table-scroll"><table><thead><tr><th>Heavy route</th><th>Fix</th></tr></thead><tbody>
      <tr><td>Left then left</td><td>Rotate right at the unbalanced node.</td></tr><tr><td>Right then right</td><td>Rotate left there.</td></tr>
      <tr><td>Left then right</td><td>Rotate left on the left child, then right on the unbalanced node.</td></tr>
      <tr><td>Right then left</td><td>Rotate right on the right child, then left on the unbalanced node.</td></tr>
      </tbody></table></div>
      <p>One rotation changes a constant number of links. With stored heights, search, insert, and delete take <code>O(log n)</code>. You follow a branch to find the key or insertion spot, and may fix nodes on the way back up.</p>
      <p>For a priority queue, push inserts a key and pop finds and removes the highest-priority key. With the highest key on the right, follow right children to find it. Both operations take <code>O(log n)</code>. To print highest to lowest, visit right → root → left. That visits all <code>n</code> nodes and takes <code>O(n)</code>.</p>`, "avl", quiz(
      "The node’s left subtree grew on its right side. What happens first?", ["Rotate right at the unbalanced node", "Rotate left at its left child", "Rotate left at its right child"], 1, "Straighten the bent left-right route before rotating the unbalanced node right.")),
  ]),

  lesson("t-graphs", "Graph basics and traversal",
    "Draw the arrows first. Decide how the graph is stored before you count anything or follow a route.", [
    section("Vertices, edges, and degree", `
      <p>A graph has <var>V</var> vertices and <var>E</var> edges. An undirected edge goes both ways. In a digraph, <code>0 → 2</code> goes one way. The out-degree of <code>0</code> goes up by one, and the in-degree of <code>2</code> goes up by one.</p>
      <p>A path follows edges. Its unweighted length is the number of edges. A weighted path adds the weights. A simple graph has no self-loops or parallel edges. In a simple undirected graph, the degrees add to <code>2E</code> and at most <code>V(V−1)/2</code> edges are possible.</p>`, "graph-form"),
    section("Choose a representation", `
      <div class="table-scroll"><table><thead><tr><th>Storage</th><th>Space</th><th>Looking for one edge</th></tr></thead><tbody>
      <tr><td>Adjacency matrix</td><td><code>O(V²)</code></td><td><code>O(1)</code> cell lookup</td></tr>
      <tr><td>Adjacency lists</td><td><code>O(V + E)</code></td><td>Scan the source’s outgoing list</td></tr>
      <tr><td>Unsorted edge array</td><td><code>O(E)</code> for edge records, plus any separate vertex storage</td><td><code>O(E)</code> scan</td></tr>
      </tbody></table></div>
      <p>With directed edges, matrix rows are sources and columns are destinations. For an undirected graph, the cells mirror across the diagonal. A list entry stores the neighbour’s label. A weighted representation stores the weight too. Check the format’s rule for “no edge,” especially if zero-weight edges are allowed.</p>
      <p>If you have 10,000 already numbered vertices and at most 20 edges, an edge array stores the fewest entries when speed is irrelevant. An adjacency list keeps a head slot for each vertex, including isolated ones.</p>`, "", quiz(
      "With 10,000 known vertex IDs and only 20 edges, which representation can store just the edge records?", ["Adjacency matrix", "Unsorted edge array", "One list head per vertex"], 1, "The endpoints are stored with the edges, and the vertex IDs are known separately.")),
    section("BFS and DFS", `
      <p><strong>BFS</strong> uses a queue. Mark a vertex at the moment you put it in so several parents cannot add the same vertex. Take the next queued vertex, explore its neighbours and enqueue the ones you just discovered. The first discovery gives a fewest-edge path.</p>
      <p><strong>DFS</strong> follows one branch until it reaches a dead end, then returns and tries the next branch. Mark at entry. Use recursion or an explicit stack. Neither traversal visits an isolated component from a different component.</p>
      <p>Record a parent whenever you discover a vertex. Starting at the target and following parents leads back to the source. Reverse that sequence for the forward path. When an exam gives an ordering for neighbours, use it. Otherwise several valid orders may exist.</p>
      <p>A whole-graph traversal takes <code>O(V + E)</code> with adjacency lists and <code>O(V²)</code> with a matrix. The queue, seen array or recursive stack can use <code>O(V)</code> extra space.</p>`, "bfs"),
    section("Depth-first walk", `
      <p>With a recursive DFS, the order in which you discover a vertex can differ from the order in which you finish it. Finishing means all of its outgoing branches have been checked.</p>
      <p>In an undirected simple graph, an edge to a visited vertex other than the parent signals a cycle. In a digraph, an edge to a vertex that is <strong>still on the current DFS branch</strong> signals a directed cycle. A vertex that already finished can be reached without a cycle.</p>`, "dfs"),
    section("Connected components, Euler paths and circuits", `
      <p>To label connected components in an undirected graph, start another traversal whenever a vertex is still unlabelled. Give the vertices from that search the same label.</p>
      <p>An <strong>Euler path</strong> uses every edge exactly once. You can visit a vertex more than once. An <strong>Euler circuit</strong> uses every edge exactly once and finishes where it started.</p>
      <h3>How to check an undirected graph</h3>
      <ol>
        <li><strong>Check connectivity.</strong> All vertices with edges must be in the same connected component. Ignore isolated vertices here because they have no edges to use. Two separate triangles fail this check even though every degree is even.</li>
        <li><strong>Count odd degrees.</strong> A vertex’s degree is the number of edges touching it. Once the connectivity check passes, use this table.</li>
      </ol>
      <div class="table-scroll"><table><thead><tr><th scope="col">Odd-degree vertices</th><th scope="col">What exists?</th></tr></thead><tbody>
      <tr><td>0</td><td>An Euler path that returns to its start, so it is also an Euler circuit.</td></tr>
      <tr><td>2</td><td>An Euler path. Start at either odd vertex and finish at the other.</td></tr>
      <tr><td>More than 2</td><td>No Euler path or circuit.</td></tr>
      </tbody></table></div>
      <p>Every time you arrive at a vertex and leave it, you use a pair of edges. When an Euler path has different endpoints, the start has one extra departure and the end has one extra arrival. That is why those two degrees are odd.</p>`, "euler", quiz(
      "A connected graph has exactly two vertices of odd degree. Which route is guaranteed?", ["An Euler path with different endpoints", "An Euler circuit", "A Hamiltonian circuit"], 0, "The two odd-degree vertices must be the start and end of the Euler path."), "components-euler-paths-and-hamiltonian-paths"),
    section("Hamiltonian paths and circuits", `
      <p>A <strong>Hamiltonian path</strong> visits every vertex exactly once. A <strong>Hamiltonian circuit</strong> also uses an edge from the last vertex back to the start. The graph may have extra edges that your route never uses.</p>
      <h3>How to tell if one exists</h3>
      <p><strong>To show yes, give a route.</strong> Tick off each vertex exactly once and check that every step follows an edge. For a circuit, check the edge back to the start too.</p>
      <p><strong>To show no, look for something that makes a route impossible.</strong> For the undirected graphs here, a disconnected graph rules out both. A vertex with just one edge can only be an endpoint, so even one rules out a Hamiltonian circuit. Three or more such vertices rule out a path too because a path only has two endpoints.</p>
      <p>If those checks don’t decide it, try routes one neighbour at a time. If you get stuck, go back a step and try a different unused neighbour. That’s <strong>backtracking</strong>. For a path, try different starting vertices as needed. For a circuit, one start is enough because you could read any valid circuit from that vertex. The lecture’s search can take <code>O(V!)</code> time, and Hamiltonian path is NP-hard.</p>`, "hamiltonian", quiz(
      "A connected undirected graph has three vertices that each have just one edge. Can it have a Hamiltonian path?",
      ["Yes, because the graph is connected", "No, because a path only has two endpoints", "Yes, if you start at one of those three vertices"], 1,
      "Each of the three vertices would need to be an endpoint. A path only has room for two."), "hamiltonian-paths-and-cycles"),
  ]),
  lesson("t-paths", "Reachability, Warshall, and Dijkstra",
    "Reachability asks whether a route exists. Shortest paths ask for the smallest total cost. Each uses a different update.", [
    section("Directed reachability", `
      <p>To check whether a source can reach a target, run BFS or DFS from the source. Follow outgoing arrows. The target is reachable if the search finds it.</p>
      <p>A strongly connected component is a maximal group in which every member can reach every other by following the arrows.</p>`),
    section("Warshall’s transitive closure", `
      <p>Start with a copy of the adjacency matrix. Pick one vertex to use as a new stopover. If the start can reach that stop, and the stop can reach the destination, mark that pair reachable. Keep any pair that was reachable already.</p>
      <p>Finish every start–destination pair for the current stopover before moving to the next stop. After one round, every marked path can use the stops considered so far. That is why the stopover loop goes on the outside. The algorithm uses <code>O(V³)</code> time and <code>O(V²)</code> matrix space.</p>
      <p>The course version copies the original diagonal too. A diagonal entry can later become true when a cycle lets a vertex return to itself.</p>`, "warshall", quiz(
      "What belongs in Warshall’s outer loop?", ["The possible intermediate vertex", "The destination", "The starting vertex"], 0, "One full round lets every pair use the same new intermediate vertex.")),
    section("Dijkstra from a single source", `
      <p>Use this for <strong>nonnegative edge weights</strong>. Set the source distance to zero and the others to infinity. Repeatedly settle the unvisited vertex with the smallest distance so far.</p>
      <p>For every edge leaving it, add the current vertex’s distance and the edge weight. That is the candidate distance <em>from the original source</em>. If the candidate is smaller, update the distance and set the predecessor to the current vertex. This is called relaxing the edge.</p>
      <p>If the next smallest distance is infinity, the remaining vertices are unreachable. Trace both arrays after each settled vertex. On equal distances, follow any tie rule the question gives. Keep the earlier predecessor on equality if your update uses a strict improvement.</p>
      <p>Scanning the remaining vertices for the smallest distance takes <code>O(V²)</code> overall. The lecture lists <code>O(E + V log V)</code> for its priority-queue analysis. The nonnegative-weight rule ensures a later route cannot make a settled distance smaller.</p>`, "dijkstra", quiz(
      "A has distance 4. The edge from A to B weighs 2 and B currently has distance 9. What is B’s new distance?", ["2", "6", "9"], 1, "The route costs 4 to reach A and another 2 to reach B.")),
  ]),
  lesson("t-mst", "Prim, Kruskal, and spanning trees",
    "Use the same graph to watch Prim grow one tree and Kruskal join separate groups.", [
    section("What the question is asking for", `
      <p>A spanning tree connects every vertex with no cycle. On <var>V</var> vertices it has <code>V−1</code> edges. A <strong>minimum spanning tree</strong> minimises the <em>sum of its edge weights</em>. A shortest-path tree instead minimises distances from one source. The two goals can give different trees.</p>
      <p>For a bridge-building question, make each island a vertex and each possible bridge an edge weighted by its cost. Connecting everything with the smallest total cost is an MST problem.</p>`),
    section("Kruskal", `
      <p>Sort the edges by weight. Start with no edges. Add edges from cheapest to most expensive, skipping any edge that would create a cycle. Stop after adding <code>V − 1</code> edges.</p>
      <p>To check for a cycle, look for a path between the edge’s ends using the edges you’ve already added. With adjacency lists, this check takes up to <code>O(V)</code> per edge you try, so the total time is <code>O(VE)</code>.</p>`, "kruskal"),
    section("Prim", `
      <p>Start from one vertex. Of the edges that leave your current tree, take the cheapest. Its other endpoint joins the tree. Repeat. Every accepted edge touches the tree you already grew.</p>
      <p>Scanning the edge set to find the cheapest eligible edge each time takes <code>O(VE)</code> overall. The slides also give <code>O(E + V log V)</code> for the Fibonacci-heap version.</p>`, "prim", quiz(
      "Halfway through, the selected edges form two disconnected groups. Which algorithm could have produced that state?", ["Prim only", "Kruskal only", "Both"], 1, "Prim always grows one connected tree. Kruskal may have several groups before it joins them.")),
  ]),
  lesson("t-hash", "Hashing, maps, and sets",
    "A collision means two keys want the same place. How you handle that collision changes the trace and the costs.", [
    section("Hashing and load factor", `
      <p>A hash function maps a key to a slot. With 7 slots and <code>key % 7</code>, keys <code>3</code> and <code>10</code> both choose slot 3. A good hash spreads similar keys across the table.</p>
      <p><strong>Separate chaining</strong> stores both keys in the same slot’s linked list. More keys than slots can fit.</p>
      <p><strong>Load factor (alpha)</strong> is <code>α = stored values ÷ slots</code>. It tells you how many values a slot’s list holds on average.</p>
      <p>With a good hash function, insert, lookup and delete take <code>O(1)</code> on average when <code>α ≤ 1</code> and <code>O(M/N)</code> on average when <code>α &gt; 1</code>. <code>M</code> is the number of stored values and <code>N</code> is the number of slots. The worst case is <code>O(M)</code> when all keys land in the same slot.</p>`, "chain"),
    section("Linear probing and deletion", `
      <p><strong>Open addressing</strong> stores entries in the slots themselves. Linear probing starts at the hashed slot and moves one position at a time, wrapping around. In a search, a slot that has never been used ends the probe. A deleted marker keeps the probe going.</p>
      <p>You can also delete by reinserting subsequent clustered keys as the question’s algorithm specifies. Know which deletion rule the question uses. Adjacent occupied slots can form a cluster, leading to more probes and an <code>O(M)</code> worst case for <var>M</var> slots. Expected <code>O(1)</code> needs a suitable hash/probe model and load kept sufficiently below 1.</p>`, "probe", quiz(
      "While searching with linear probing, you hit a tombstone. What next?", ["Continue the probe", "Stop as absent", "Return that tombstone as the key"], 0, "A key inserted after a collision may be farther along this same probe sequence.")),
    section("Double hashing and resizing", `
      <p>Double hashing uses a second hash for the step size. It needs a nonzero step that is coprime to the table capacity to be able to reach every slot. A step of 2 can only reach half the slots in a table of size 6.</p>
      <p>When resizing a table, reinsert keys using the new table size. The same key can map to a different slot after resizing. The slides suggest roughly doubling the number of slots each time.</p>`, "double-hash"),
    section("Using maps and sets in a question", `
      <p>For Two Sum, walk the items once. For a target of <code>6</code>, ask whether you have already seen <code>6 − current</code>, then add the current value to the set. Doing the check first stops you from using the same position twice. A second occurrence of a value can still form a pair.</p>
      <p>Use a counter map for frequencies, toggle a set entry for odd occurrences, and compare character counts for anagrams. Hash-based solutions often take expected <code>O(n)</code> under ordinary hashing assumptions. A sorted alternative may give a different guarantee or use different space.</p>`, "twosum"),
  ]),
  lesson("t-heaps", "Heaps and priority queues",
    "A heap gives quick access to the highest priority. You only need to repair the path affected by an insert or removal.", [
    section("Heap shape and array indices", `
      <p>A priority queue returns the highest-priority item. A max heap has its largest key at the root. A min heap has its smallest key there. Parents obey the priority rule relative to their children. A heap also has to be complete, with the last row filled from the left.</p>
      <p><strong>The course’s priority-queue heap starts at index 1.</strong> Index 0 is unused. From index <code>i</code>, the left child is at <code>2*i</code>, the right child is at <code>2*i + 1</code>, and the parent is at <code>i / 2</code>, rounded down. For example, index 3 has parent 1 and possible children 6 and 7.</p>
      <p>Peek takes <code>O(1)</code>. Insert and remove the root take <code>O(log n)</code> worst case. Searching for an arbitrary value can be <code>O(n)</code>. Heap order tells you how a parent compares to its descendants, with no separate ordering between sibling branches.</p>`),
    section("Insert and remove", `
      <p>Insert at the next free slot to keep the tree complete. Fix <strong>up</strong> by swapping with the parent while the pair is out of order. To remove the root, move the last item to the root, shrink the heap, then fix <strong>down</strong>. Compare both children and swap with the better-priority child when a swap is needed.</p>
      <p>For a min heap choose the smaller child. For a max heap choose the larger one. When an exam asks for a trace, write the resulting array after every whole operation.</p>`, "heap", quiz(
      "After moving the last item to the root on removeMin, which child can you swap it with?", ["The smaller child, if needed", "Always the left child", "The larger child, if needed"], 0, "Promoting the smaller child preserves min-heap order with both branches.")),
    section("Heap sort", `
      <p>Heapify a max heap to sort ascending. The root is the largest remaining key. Swap it with the last active slot, remove that slot from the heap, and fix the root down. The sorted suffix grows on the right.</p>
      <p><strong>For heapsort, the lecture starts the heap at index 0.</strong> The heap lives directly inside the original array, including its first slot. The children are at <code>2*i + 1</code> and <code>2*i + 2</code>. For an item below the root, its parent is at <code>(i - 1) / 2</code>, rounded down.</p>
      <p>Building by repeated fix-up takes <code>O(n log n)</code> worst case. Bottom-up heapify starts from the last parent and fixes down to the root. Most nodes are near the bottom and move only a short way, giving <code>O(n)</code> for the build. Repeated extraction gives <code>O(n log n)</code> worst-case time for the whole sort.</p>
      <p>The ordinary array implementation is in-place and unstable. It is useful when you want <code>O(n log n)</code> worst-case sorting with constant extra array storage.</p>`, "heapsort"),
    section("Selecting a priority queue implementation", `
      <p>An unordered array can append quickly and scan for the best item on removal. A sorted array can put the best item at the end for <code>O(1)</code> removal, but insertion may shift <code>O(n)</code> items. A binary heap gives <code>O(log n)</code> for adding or removing the highest-priority item.</p>`),
  ]),
  lesson("t-tries", "Tries and prefixes",
    "Read a word one character at a time. A marker tells you which prefixes actually count as stored words.", [
    section("Search, insert, and count", `
      <p>A trie stores keys as paths from the root. Every edge reads one character. Shared prefixes share nodes. A word-end marker matters because you can reach a prefix that was never stored as a complete key.</p>
      <p>Insert by following or creating the next child for each character, then mark the final node. Exact lookup checks the word-end marker. For autocomplete, follow the typed prefix and look below it for nodes marked as word ends.</p>
      <p>In a canonical trie of nonempty words, with <var>n</var> nodes excluding the root and <var>m</var> leaves, the minimum number of marked words is <var>m</var> and the maximum is <var>n</var>. Each leaf must finish a word and each non-root node can finish one.</p>`, "trie", quiz(
      "The trie stores cart. Does it necessarily store car as a complete word?", ["Yes", "No. Check the word-end marker at car."], 1, "A path for a prefix can exist without a complete word at that node.")),
    section("Delete and compare representations", `
      <p>To delete a word, clear its marker. Remove nodes walking back up only when they have no children and no word marker. A node may still support a longer word or another marked prefix.</p>
      <p>With a child array indexed by character, searching a key of length <var>m</var> is <code>O(m)</code>. Child arrays can use many empty slots. Storing the children in a linked list saves space and can make finding the right child slower. A compressed trie combines a chain of nodes when the intermediate nodes have one child and no word-end marker.</p>
      <p>Keep trie theory on your list. In the practice plan, older trie <em>programming</em> questions are optional based on the scope you reported.</p>`, "trie-delete"),
  ]),
  lesson("t-exam", "Putting theory answers together",
    "Make the first line your answer. Use the next line to show the rule or calculation that earns it.", [
    section("Answer patterns", `
      <ul>
      <li><strong>Trace.</strong> Write the starting state, then show the change after each required pass or operation. For Dijkstra, show settled order, distances and predecessors.</li>
      <li><strong>Big O.</strong> Say what the variables count. Give work per step and how many steps you take. Finish with the overall bound and the case you used.</li>
      <li><strong>Choose an ADT.</strong> Use the costs of the operations that the question says are frequent. Give one reason the trade-off fits.</li>
      <li><strong>Yes or no.</strong> Name the relevant rule, show how the given example satisfies or violates it, and state the conclusion.</li>
      </ul>
      <p>For 26T3, the course lists 50 marks in each section. The exam hurdles are at least 25% in each section and 40/100 overall, so each section floor is 12.5 out of 50. Past papers use different splits.</p>`),
    section("Relevant recap topics", `
      <p>Practise comparing heap order with BST order, choosing a graph representation, telling Dijkstra apart from MST algorithms, and reading word-end markers in tries.</p>
      <p>Try the <a href="#practice/theory">theory practice set</a>, then move to a paper from <a href="#sources">course sources</a>.</p>`),
  ]),
];
