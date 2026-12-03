function programSection(title, html, { examples = [], traces = "", check = null } = {}) {
  return { ...section(title, html, traces, check), examples };
}

function drillTerminalCommand(id) {
  const url = new URL("practice/" + id, location.href);
  const folder = url.protocol === "file:" ? decodeURIComponent(url.pathname) : "practice/" + id;
  return "cd '" + folder.replaceAll("'", "'\\''") + "' && ./autotest";
}

function drillRoute(drill) {
  return drill.lesson.split("/")[0] + "/drill-" + drill.id;
}

function renderDrillSection(group) {
  const links = CODING_DRILLS.filter(drill => drill.group === group).map(drill =>
    `<li><a href="#${drillRoute(drill)}">${escapeHtml(drill.title)}</a></li>`
  );
  return section(group, `<ul class="drill-index">${links.join("")}</ul>`);
}

const DRILL_GROUPS = [...new Set(CODING_DRILLS.map(drill => drill.group))];

const PROGRAMMING = [
  lesson("p-snippets", "Code snippets", "", [
    section("Sorting algorithms", `
      <p>If you need to sort an array of integers, copy insertion sort from the manual. Change <code>Item</code> to <code>int</code> and change <code>lt</code> to <code>&lt;</code>.</p>
      <pre><code class="language-c">insertionSort(arr, 0, n - 1)</code></pre>`),
    section("Recursion", `
      <p>Use this pattern when recursively modifying the structure of a linked list or tree (e.g. inserting or deleting nodes)</p>
      <section id="recursive-linked-list-pattern" class="snippet-entry">
        <h3>When you're modifying a linked list recursively</h3>
        <pre><code class="language-c">${escapeHtml(`list->next = recursiveFunction(list->next);

return list;`)}</code></pre>
      </section>
      <section id="recursive-bst-pattern" class="snippet-entry">
        <h3>When you're modifying a BST recursively</h3>
        <pre><code class="language-c">${escapeHtml(`t->left = recursiveFunction(t->left);
t->right = recursiveFunction(t->right);

return t;`)}</code></pre>
      </section>
      <section id="capturing-the-returned-pointer" class="snippet-entry">
        <h3>Capturing the Returned Pointer</h3>
        <p>When calling a function that modifies the structure of a linked list or tree, capture the returned pointer because the head or root may change.</p>
        <h4>Linked list example (inserting a node)</h4>
        <pre><code class="language-c">list = listInsertOrdered(list, value);</code></pre>
        <h4>BST example (performing a rotation)</h4>
        <pre><code class="language-c">t = rotateRight(t);</code></pre>
        <h4>BST example (deleting leaf nodes)</h4>
        <pre><code class="language-c">t = bstDeleteLeaves(t);</code></pre>
        <p>Simply calling the function without assigning its return value may cause you to lose the updated head or root.</p>
      </section>`),
    section("Linked lists", `
      <section id="reversing-a-linked-list" class="snippet-entry">
        <h3>Reversing a linked list</h3>
        <pre><code class="language-c">${escapeHtml(`struct node *listReverse(struct node *head) {
    struct node *prev = NULL;
    struct node *curr = head;

    while (curr != NULL) {
        struct node *next = curr->next;
        curr->next = prev;
        prev = curr;
        curr = next;
    }

    return prev;
}`)}</code></pre>
      </section>`),
    section("Trees", `
      <section id="tree-height" class="snippet-entry">
        <h3>Tree height</h3>
        <pre><code class="language-c">${escapeHtml(`int height(struct node *t) {
    // empty, return -1
    if (t == NULL) {
        return -1;
    }

    // leaf, return 0
    if (t->left == NULL && t->right == NULL) {
        return 0;
    }

    int left_height = height(t->left);
    int right_height = height(t->right);

    // return: 1 + larger height
    if (left_height > right_height) {
        return 1 + left_height;
    } else {
        return 1 + right_height;
    }
}`)}</code></pre>
      </section>
      <section id="bst-find" class="snippet-entry">
        <h3>Find a value in a BST</h3>
        <pre><code class="language-c">${escapeHtml(`void bstFind(struct node *t, int value, bool *found) {
    if (t == NULL) {
        return;
    }

    if (t->value == value) {
        *found = true;
    }

    bstFind(t->left, value, found);
    bstFind(t->right, value, found);
}`)}</code></pre>
        <p>How to use from <code>main</code> function (Ensure the variable being passed in is initialised to <code>false</code>)</p>
        <pre><code class="language-c">bool found1 = false;
bstFind(t, 42, &amp;found1);</code></pre>
      </section>
      <section id="count-tree-nodes" class="snippet-entry">
        <h3>Count tree nodes</h3>
        <pre><code class="language-c">${escapeHtml(`void countNodes(struct node *t, int *count) {
    if (t == NULL) {
        return;
    }

    *count = *count + 1;

    countNodes(t->left, count);
    countNodes(t->right, count);
}`)}</code></pre>
      </section>`),
    section("Graphs", `
      <section id="filling-in-a-connected-component-array-using-bfs" class="snippet-entry">
        <h3>Filling in a connected component array using BFS</h3>
        <p>It is <code>int *components</code> because it returns the array. If you want to return the number of components, use <code>int main</code>.</p>
        <pre><code class="language-c">${escapeHtml(`void bfsComponents(Graph g, int src, int *component_of, int comp_no);

int *components(Graph g) {
    int *component_of = malloc(g->nV * sizeof(int));

    for (int i = 0; i < g->nV; i++) {
        component_of[i] = -1;
    }

    int comp_no = 0;

    for (int v = 0; v < g->nV; v++) {
        if (component_of[v] == -1) {
            bfsComponents(g, v, component_of, comp_no);
            comp_no++;
        }
    }

    return component_of;
}

void bfsComponents(Graph g, int src, int *component_of, int comp_no) {
    Queue q = QueueNew();

    component_of[src] = comp_no;
    QueueEnqueue(q, src);

    while (QueueIsEmpty(q) == false) {
        int removed = QueueDequeue(q);

        for (int destination = 0; destination < g->nV; destination++) {
            if (g->edges[removed][destination] && component_of[destination] == -1) {
                component_of[destination] = comp_no;
                QueueEnqueue(q, destination);
            }
        }
    }

    QueueFree(q);
}`)}</code></pre>
      </section>
      <section id="detect-a-cycle-using-bfs" class="snippet-entry">
        <h3>Detect a cycle in a simple undirected graph using BFS</h3>
        <p>Uses an exposed adjacency matrix (<code>g-&gt;edges</code>).</p>
        <p>Important part is <code>else if (pred[removed] != destination)</code> since it tells us that a cycle was found.</p>
        <pre><code class="language-c">${escapeHtml(`bool bfsHelper(Graph g, int src, int *pred);

bool hasCycle(Graph g) {
    int *pred = malloc(sizeof(int) * g->nV);

    for (int i = 0; i < g->nV; i++) {
        pred[i] = -1;
    }

    // Check every connected component (for if the graph is disconnected)
    for (int source = 0; source < g->nV; source++) {
        // if already looked at that vertex then skip
        if (pred[source] != -1) {
            continue;
        }
\t
        // check cycle
        bool answer = bfsHelper(g, source, pred);
\t
        // found cycle
        if (answer == true) {
            free(pred);
            return true;
        }
    }
\t
    // no cycle
    free(pred);
    return false;
}

bool bfsHelper(Graph g, int src, int *pred) {
    Queue q = QueueNew();

    pred[src] = src;
    QueueEnqueue(q, src);

    while (QueueSize(q) > 0) {
        int removed = QueueDequeue(q);

        for (int destination = 0; destination < g->nV; destination++) {
            if (g->edges[removed][destination] == true) {
\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20
                // Unvisited vertex
                if (pred[destination] == -1) {
                    pred[destination] = removed;
                    QueueEnqueue(q, destination);
                }

                // Already visited and not the predecessor
                else if (pred[removed] != destination) {
                    QueueFree(q);
                    return true;
                }
\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20\x20
            }
        }
    }

    QueueFree(q);
    return false;
}

`)}</code></pre>
      </section>
      <section id="dijkstra-using-a-priority-queue" class="snippet-entry">
        <h3>Dijkstra using a priority queue</h3>
        <p>Include <code>&lt;limits.h&gt;</code> for <code>INT_MAX</code>, the initial distance for unreached vertices. The matrix uses <code>0</code> for no edge, and all distance sums must stay below <code>INT_MAX</code>.</p>
        <p>For a max-priority queue (like the one in the course manual), use <code>-dist[destination]</code> so the smallest distance is removed first. For a min-priority queue, use <code>dist[destination]</code>.</p>
        <p>This version assumes <code>PqInsert(pq, vertex, priority)</code> and that <code>PqDelete(pq)</code> returns a vertex (<code>int</code>). Check the signatures in your supplied <code>Pq.h</code>.</p>
        <pre><code class="language-c">${escapeHtml(`#include <stdlib.h>
#include <stdbool.h>
#include <limits.h> // Provides INT_MAX
#include "Pq.h"

void dijkstra(Graph g) {
    int src = 0;

    int *dist = malloc(g->nV * sizeof(int));
    int *pred = malloc(g->nV * sizeof(int));
    bool *visited = malloc(g->nV * sizeof(bool));

    for (int i = 0; i < g->nV; i++) {
        dist[i] = INT_MAX;
        pred[i] = -1;
        visited[i] = false;
    }

    Pq pq = PqNew();

    dist[src] = 0;
    PqInsert(pq, src, 0);

    while (PqIsEmpty(pq) == false) {
        int removed = PqDelete(pq);
        visited[removed] = true;

        for (int destination = 0; destination < g->nV; destination++) {
            int weight = g->edges[removed][destination];

            if (weight > 0 && visited[destination] == false) {
                if (dist[removed] + weight < dist[destination]) {
                    dist[destination] = dist[removed] + weight;
                    pred[destination] = removed;

                    PqInsert(pq, destination, -dist[destination]);
                }
            }
        }
    }

    // Use dist and pred arrays here

    PqFree(pq);
    free(dist);
    free(pred);
    free(visited);
}`)}</code></pre>
      </section>
      <section id="warshall-copy-matrix" class="snippet-entry">
        <h3>Warshall’s algorithm: make a copy of the adjacency matrix</h3>
        <pre><code class="language-c">${escapeHtml(`bool **reachable = malloc(g->nV * sizeof(bool *));

for (int source = 0; source < g->nV; source++) {
    reachable[source] = malloc(g->nV * sizeof(bool));

    for (int destination = 0; destination < g->nV; destination++) {
        reachable[source][destination] = g->edges[source][destination];
    }
}`)}</code></pre>
      </section>
      <section id="warshall" class="snippet-entry">
        <h3>Warshall’s algorithm: main loops</h3>
        <p>Order matters: must be <code>middle</code> loop, <code>source</code> loop, then <code>destination</code> loop. Start with <code>reachable</code> as a copy of the adjacency matrix.</p>
        <pre><code class="language-c">${escapeHtml(`for (int middle = 0; middle < g->nV; middle++) {
    for (int source = 0; source < g->nV; source++) {
        for (int destination = 0; destination < g->nV; destination++) {
            if (reachable[source][middle] == true && reachable[middle][destination] == true) {
                reachable[source][destination] = true;
            }
        }
    }
}`)}</code></pre>
      </section>
      <section id="warshall-free-matrix" class="snippet-entry">
        <h3>Warshall’s algorithm: freeing matrix</h3>
        <pre><code class="language-c">${escapeHtml(`for (int source = 0; source < g->nV; source++) {
    free(reachable[source]);
}

free(reachable);`)}</code></pre>
      </section>
      <section id="updating-a-reachability-matrix-when-a-new-edge-is-added" class="snippet-entry">
        <h3>Updating a reachability matrix when a new edge is added</h3>
        <p>Undirected graph. Assumes <code>1</code>s on the diagonal.</p>
        <p>The <code>source</code> is adjacent to <code>u</code>, and <code>v</code> is adjacent to <code>destination</code>. Since there is an edge from <code>u</code> to <code>v</code> that was added, the <code>destination</code> must be reachable from <code>source</code>.</p>
        <pre><code class="language-c">${escapeHtml(`for (int source = 0; source < g->nV; source++) {
    for (int destination = 0; destination < g->nV; destination++) {
        if (matrix[source][u] == 1 && matrix[v][destination] == 1) {
            matrix[source][destination] = 1;
            matrix[destination][source] = 1;
        }
    }
}`)}</code></pre>
      </section>`),
  ]),
  lesson("p-start", "Open the starter files",
    "Find the function to write, read the supplied interface, then test one small input you can work out by hand.", [
    section("Choose a coding task", `
      <div class="actions">
        <a class="button primary-button" href="#p-drills">Try the runnable C exercises</a>
        <a class="button" href="#p-snippets">Code snippets</a>
      </div>
      <div class="programming-route">
        <a href="#p-lists/walk-count-search-or-relink"><strong>Walk a linked list</strong><span>Count rises, append, or reverse</span></a>
        <a href="#p-trees/add-a-depth-or-height-condition"><strong>Write tree recursion</strong><span>Count at a level or return height</span></a>
        <a href="#p-graphs/bfs-with-the-course-queue"><strong>Write BFS or DFS</strong><span>Use a queue or recursive helper</span></a>
        <a href="#p-weighted"><strong>Code weighted graphs</strong><span>Dijkstra, Prim, and Kruskal</span></a>
        <a href="#p-lists/a-new-sorted-list"><strong>Merge two sorted lists</strong><span>Build a new output list, as in 21T2 Q12</span></a>
        <a href="#p-hash"><strong>Use a hash table</strong><span>Frequencies and Two Sum</span></a>
      </div>
      <p>Try a task against its small test before opening the worked C. The starter note tells you which headers and types the example expects.</p>
      <p>For extra array and recursion practice, see <a href="#p-sorts">optional sorting code</a>.</p>`),
    section("Which file do I touch?", `
      <ul>
      <li><strong>The question’s .c file</strong> is where you implement the function. Keep its name, return type, and parameters.</li>
      <li><strong>The .h file</strong> shows types and available functions. Open it to read the fields and names. Leave it as supplied.</li>
      <li><strong>The support .c files</strong> implement provided helpers. Read these to see what a helper does.</li>
      <li><strong>The tester</strong> reads input and calls your function. It usually handles printing. Return or fill in exactly what the question asks for.</li>
      </ul>
      <p>For 22T3 Q11, write in <code>findShortestSublist.c</code>. Read <code>list.h</code> to see <code>List</code>, <code>ListNew</code> and <code>newNode</code>. Read <code>list.c</code> to see how they work.</p>
      <p>Check the special rules on each question. Some past questions forbid arrays, allocation, or loops. The exam also restricts additional headers and global or static <em>variables</em>.</p>`, "", quiz(
      "Where does your findShortestSublist implementation belong?", ["list.h", "testFindShortestSublist.c", "findShortestSublist.c"], 2, "The question names its own .c file. The rest of the starter supports the function.")),
    programSection("C basics to keep handy", `
      <ul>
        <li><strong>Array.</strong> An array of length <code>n</code> has indices <code>0</code> through <code>n - 1</code>. When a function receives an array, use the length it was given. Its elements can hold counters, flags, or output values.</li>
        <li><strong>Struct.</strong> Use <code>record.value</code> for a struct variable and <code>ptr-&gt;value</code> for a pointer to a struct. Check that the pointer refers to an object before using <code>-&gt;</code>.</li>
        <li><strong>Assignment and comparison.</strong> <code>count = 0</code> writes a value. <code>count == 0</code> asks a yes-or-no question. Use <code>count++</code> to add one.</li>
        <li><strong>Function arguments.</strong> A function gets a copy of each argument. Assigning to a parameter only changes that copy. Writing through a pointer parameter can change the object in the caller. Pass <code>&amp;count</code> when a helper needs to update the caller’s <code>count</code>.</li>
        <li><strong>Helper functions.</strong> Write a helper above the function that calls it, or declare it first. You can call a supplied helper once its declaration is available through the starter’s header.</li>
      </ul>`, { examples: ["array-count"] }),
    section("Build and run one case", `
      <p>From the question’s directory on CSE, save your code and run <code>make</code> or the supplied <code>./autotest</code>. This example feeds the first input file into the list tester and lets you compare it to the expected output.</p>
      <pre><code class="language-bash">make
./testFindShortestSublist &lt; tests/1.in
cat tests/1.exp
./autotest</code></pre>
      <p>A compiler error gives you a file and line. Start with the first error. If it builds and then hangs, interrupt with <kbd>Ctrl+C</kbd> and check which path through your loop fails to move. If it crashes, look at reads through <code>NULL</code> and freed pointers.</p>
      <p>Use expected and actual output for a tiny case. Debug prints help while tracing. Remove them before running tests that compare stdout exactly. Public tests are a starting point for checking an answer.</p>`),
    section("Turn the prompt into a tiny example", `
      <ol>
        <li>Say what the function gets and what it returns or writes.</li>
        <li>Pick a tiny example and work out the result by hand.</li>
        <li>Say what changes in one loop pass or what one recursive call returns.</li>
        <li>Build the smallest piece first. Then try empty, one item, a tie, or a route that only appears at the end, as appropriate.</li>
      </ol>
      <p>On the day, use the paper’s submission instructions. The <a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/dsa-manual">allowed manual</a> can help you look up an operation or an algorithm’s exact loop.</p>`),
  ]),
  lesson("p-pointers", "Pointers, structs, and new nodes",
    "Learn what each pointer refers to before you write through it. A tiny list is enough to practise this.", [
    section("What List actually is", `
      <p>In 22T3 Q11, <code>List</code> is already a pointer to <code>struct list</code>. That struct holds two pointers, <code>first</code> and <code>last</code>. Each <code>struct node</code> holds a value and a <code>next</code> pointer.</p>
      <pre><code class="language-c">typedef struct list *List;

struct node {
    int value;
    struct node *next;
};

struct list {
    struct node *first;
    struct node *last;
};</code></pre>
      <p>An empty list created by <code>ListNew()</code> has a real list struct and two <code>NULL</code> fields. <code>newNode(4)</code> gives you a real node holding <code>4</code>, with <code>next</code> set to <code>NULL</code>. The list stays empty until you link the node to it.</p>`, "list-build", quiz(
      "Just after ListNew(), what do first and last point to?", ["The same new node", "NULL and NULL", "The value 0"], 1, "ListNew allocates the wrapper. It does not add any nodes.")),
    section("Read, walk, and free safely", `
      <p><code>curr</code> is a pointer. <code>curr-&gt;value</code> reads the node it points to. <code>curr = curr-&gt;next</code> moves your local pointer. <code>curr-&gt;next = added</code> changes the link inside the node. These are different updates.</p>
      <p>Check <code>curr != NULL</code> before reading a field. To compare adjacent values, check that both nodes exist. With <code>&amp;&amp;</code>, C evaluates the right operand only when the left is true. Put the pointer check first.</p>
      <p>A pointer into a supplied input list borrows a node. The owner will free the input later. When the question asks for a new list with its own nodes, look in <code>list.h</code> for the functions that create them.</p>
      <p>To free a list you own, save each node’s next pointer before freeing that node. After the free, move on using the saved pointer. The supplied <code>ListFree</code> handles this for a whole list.</p>`, "", quiz(
      "What does `curr = curr->next` change?", ["The current node’s stored next link", "Which node curr points to", "The list’s first pointer"], 1, "Assigning to the local pointer just moves your place in the list.")),
    programSection("Append one value to an output list", `
      <p>Both 22T3 Q11 and 21T2 Q12 give you <code>newNode(value)</code> in <code>list.h</code>. Call it to get a node, then link that node into your output list.</p>
      <p>If the list is empty, make the new node <code>first</code>. Otherwise, link it after the old <code>last</code>. Then update <code>last</code> in both cases.</p>`, {
      traces: "append-list", examples: ["append-value"],
    }),
    programSection("Optional node allocation without a helper", `
      <p>Use this example when the question needs fresh nodes, allows allocation, and gives you no node-creation helper. For a question like sample Q1 that asks you to reuse the existing nodes, just change the links.</p>`, {
      examples: ["new-node"],
    }),
  ]),
  lesson("p-lists", "Code linked-list functions",
    "Each pass should move a pointer, end the loop, or return. Decide early whether to reuse the input nodes or make a new list.", [
    programSection("Walk, count, search, or relink", `
      <p>Check that the current node exists before reading it. When comparing neighbours, also check its <code>next</code> pointer. When changing links, save the next node first if you still need it.</p>`, {
      traces: "recursive-append", examples: ["list-walk", "append-recursive", "reverse-list"],
    }),
    programSection("A new sorted list", `
      <p>Take the smaller front value, advance that pointer, and leave the other pointer where it is. Then copy the leftovers. With a tail pointer, the whole merge costs <code>O(n + m)</code>.</p>`, {
      traces: "merge-list", examples: ["merge-ordered"],
      check: quiz("Current values are 1 and 2. After copying 1, which pointer moves?",
        ["Only the pointer that held 1", "Both pointers", "Only the pointer that held 2"], 0,
        "The 2 is still waiting to be merged."),
    }),
    programSection("Current candidate and best answer", `
      <p>Keep one pointer for the run you are checking and another for the best run you have found. If the question wants the first result on a tie, update the best only when the new run is strictly better.</p>
      <p>Check whether to return an original node, as in <code>flas</code>, or copy the winning range, as in <code>findShortestSublist</code>.</p>`, {
      traces: "shortest", examples: ["longest-rise", "shortest-list"],
      check: quiz("Two ranges tie for shortest and the question wants the first. What should you do?",
        ["Keep the saved range", "Replace it", "Return both"], 0,
        "Only a strict improvement should replace the earlier best."),
    }),
  ]),
  lesson("p-trees", "Code BST and recursive tree functions",
    "Write what one call should return for its subtree. Then handle the empty case and work out how to combine the two child answers.", [
    programSection("Counting all nodes or only leaves", `
      <p>An empty subtree adds zero. For a total count, a present node adds one to the two child counts. For leaves, add one only when both children are missing.</p>`, {
      traces: "tree-count", examples: ["tree-counts"],
    }),
    programSection("Add a depth or height condition", `
      <p>For a level, count down as you go from root to child. For a height, each parent waits for both child heights and returns one more than the larger one.</p>
      <p>Use the <a href="#t-trees/height-balanced-trees">height-balance rule</a> to decide whether a node counts. Return height and update the count in the same walk. That avoids recalculating each subtree’s height from scratch.</p>`, {
      traces: "leaf-depth", examples: ["tree-levels", "tree-balance"],
      check: quiz("A leaf is two edges from the root and the minimum depth is two. What does that leaf call return?",
        ["0", "1", "2"], 1, "That leaf qualifies, so it contributes one."),
    }),
    programSection("Compare two trees or collect selected keys", `
      <p>For equality, compare matching positions. For a minimum gap at a BST level, walk left to right. The keys arrive in order, so comparing neighbours is enough.</p>`, {
      traces: "mindiff", examples: ["equal-tree", "tree-min-diff"],
    }),
    programSection("Traverse the tree", `
      <p>For pre-order, do the work before the child calls. For in-order, do it between them. For post-order, do it after both. For level order, queue each child when you visit its parent.</p>`, {
      traces: "traversals", examples: ["tree-traversal", "tree-stack"],
    }),
    programSection("Search, insert, and delete", `
      <p>In a BST you can choose one branch by comparing the key. For insertion and deletion, the returned pointer tells the parent what its new child is.</p>`, {
      traces: "bst", examples: ["bst-search-insert", "bst-delete"],
    }),
    programSection("Rotate a subtree", `
      <p>A rotation changes which node is the root of a subtree while keeping keys in BST order. Reconnect using the returned pointer. The middle subtree moves to the old root.</p>`, {
      traces: "rotation", examples: ["bst-rotate"],
    }),
  ]),
  lesson("p-graphs", "Code graph traversal",
    "Look at the supplied graph representation first. Choose whether you need outgoing or incoming neighbours, then pick BFS for shortest paths in edges or DFS for following branches.", [
    programSection("Walk an adjacency list", `
      <p>In sample Q3, <code>g-&gt;edges[source]</code> is the first outgoing entry. The <code>v</code> stored in that entry is the destination. Each edge adds one to the source’s out-degree and to the destination’s in-degree.</p>`, {
      traces: "degrees", examples: ["degree-lists"],
    }),
    programSection("Read a matrix and fill the answer array", `
      <p>A row is the source. A column is the destination. If the fields aren’t exposed, use the starter’s adjacency function.</p>`, {
      traces: "daytrip", examples: ["day-trip"],
      check: quiz("You find the same day-trip destination via two routes. How many times should it appear?",
        ["Once", "Twice", "Zero"], 0, "Each valid destination appears once."),
    }),
    programSection("BFS with the course queue", `
      <p>Visit one edge away, then two, and so on. Use a distance of <code>-1</code> for unseen vertices. Fill in a vertex’s distance before it enters the queue, so it can only join once.</p>
      <p>Move to the next edge after the <code>if</code> block. You still need to advance when that neighbour has already been seen.</p>`, {
      traces: "bfs", examples: ["bfs"],
    }),
    programSection("DFS for a path or a cycle", `
      <p>Visit a neighbour and follow its branch before trying the next neighbour. Mark each vertex on entry. In a directed graph, an edge to a vertex still on your recursion path proves there is a cycle.</p>`, {
      traces: "dfs", examples: ["dfs", "cycle"],
    }),
    programSection("Reachability with a queue or recursion", `
      <p>When the question asks who can reach a target, start at the target and follow incoming arrows. With no Queue ADT, an array of <code>nV</code> slots is enough for this BFS because each vertex enters once.</p>
      <p>Get the reachability working first. Then apply the question’s distance limit, degree rule, or output requirements.</p>`, {
      traces: "reverse-bfs", examples: ["reverse-bfs"],
    }),
    programSection("Recover the route from predecessor links", `
      <p>To record a BFS route, save the current vertex as the neighbour’s predecessor at the same time you first set its distance. Then read a route by following those links from the target back to the source. Dijkstra fills predecessor links too.</p>`, {
      examples: ["graph-path"],
    }),
  ]),
  lesson("p-weighted", "Code Dijkstra, Prim, and Kruskal",
    "Dijkstra finds cheapest paths from one start. Prim and Kruskal connect the whole graph as cheaply as possible. These examples use the weighted graph from Lab 08.", [
    programSection("Dijkstra for shortest paths", `
      <p>Start with distance zero at the source and infinity elsewhere. Pick the closest unfinished vertex. For each edge leaving it, see if going that way improves the neighbour’s known distance. Update its predecessor when the route improves.</p>
      <p>This version takes <code>O(V²)</code> with the lab’s matrix. Stop when no unfinished vertex has a finite distance.</p>`, {
      traces: "dijkstra", examples: ["dijkstra"],
    }),
    programSection("Prim to grow one tree", `
      <p>Add the cheapest edge from your tree to a new vertex. Queue the new vertex’s edges. Old queue entries can lead to a vertex that has since joined, so check when you take an edge out.</p>
      <p>This follows the approach you used in Lab 08 <code>GraphMst</code>. Test a triangle and then a disconnected graph.</p>`, {
      traces: "prim", examples: ["prim"],
    }),
    programSection("Kruskal to join separate parts", `
      <p>Consider edges from cheapest to most expensive. If the two endpoints are already connected in the result, adding that edge would make a cycle. Use DFS to check for that path.</p>`, {
      traces: "kruskal", examples: ["kruskal"],
    }),
  ]),
  lesson("p-hash", "Use hash tables in C",
    "Start with the operations the header gives you. Decide what the key means and what value belongs under it.", [
    programSection("Count or remember values", `
      <p>The Lab 09 table stores an integer key and value. Use the key for the item you saw. The stored value can be a count, an index, or a placeholder when you only care whether a key exists.</p>`, {
      traces: "twosum", examples: ["hash-frequencies", "hash-two-sum"],
    }),
  ]),
  lesson("p-sorts", "Optional sorting code",
    "The sample and five past papers used full sorting algorithms in theory questions. These C implementations are extra practice for array loops and recursion.", [
    programSection("Selection, bubble-up, and insertion", `
      <p>For the exam, prioritise <a href="#t-sorts">tracing sorts and knowing their Big O and properties</a>. For a sorting-related programming task from a past paper, practise <a href="#p-lists/a-new-sorted-list">merging two already-sorted lists</a>.</p>
      <p>Give each loop a job you can say out loud. Find the next smallest, carry the largest to the end, or shift larger items to make space for the next item.</p>`, {
      examples: ["basic-sorts"],
    }),
    programSection("Merge sort and quicksort", `
      <p>Mergesort does its main work after the recursive calls. Quicksort partitions first, then recurses on the two sides. Keep the pivot out of both recursive calls.</p>
      <p>For bottom-up mergesort, reuse the merge step on neighbouring runs of width 1, then 2, then 4. The <a href="https://cgi.cse.unsw.edu.au/~cs2521/26T3/dsa-manual#sorting">manual</a> shows the median-of-three quicksort partition.</p>`, {
      examples: ["merge-sort", "quick-sort"],
    }),
    programSection("Heapsort and LSD radix sort", `
      <p>In heapsort the active heap shrinks as the sorted tail grows. In LSD radix sort, preserve the order of equal digits on every pass.</p>`, {
      examples: ["heap-sort", "radix-sort"],
    }),
  ]),
  lesson("p-drills", "Try it yourself",
    "Pick an exercise to open it in its lesson.", [
    ...DRILL_GROUPS.map(renderDrillSection),
  ]),
  lesson("p-practice", "Debug and test your code",
    "Use the first small case that shows what went wrong. Fix one cause and run it again.", [
    section("Read the failure", `
      <div class="table-scroll"><table><thead><tr><th>Symptom</th><th>First check</th></tr></thead><tbody>
      <tr><td>Unused variable or missing return</td><td>Check that your function uses what it computed and returns on every path.</td></tr>
      <tr><td>Segmentation fault</td><td>Find which pointer might be NULL or belong to a freed object. Try an empty input.</td></tr>
      <tr><td>Times out</td><td>Does each loop iteration move or finish? Does the recursive problem get smaller?</td></tr>
      <tr><td>Everything returns zero</td><td>Check what the helper returns and whether the caller uses it. Trace a nonzero example.</td></tr>
      <tr><td>List prints empty after appending</td><td>Check first and each next link. Updating only last cannot connect a node.</td></tr>
      <tr><td>Off by one</td><td>Try one node, the final node, the exact depth cutoff, start equal to end, or an equal-length candidate.</td></tr>
      </tbody></table></div>
      <p>Test one thing you chose. For a list builder, add the first node. For a tree helper, try one qualifying leaf. For graph search, pick a case that fails if you follow edges backwards.</p>`),
    section("Practice path", `
      <ol>
        <li>Use the <a href="#practice/programming">short programming checks</a> to practise each move.</li>
        <li>Use <a href="#p-drills">Try it yourself</a> to find a runnable C exercise in its lesson. See the <a href="practice/README.md">autotest instructions</a> for commands that run individual cases or check for memory errors.</li>
        <li>For more questions, open the <a href="../Programming/index.html">earlier programming drills</a> or the <a href="../COMP2521-problem-solving-workshop/index.html">problem-solving workshop</a>.</li>
        <li>On a fresh paper, read the programming questions before picking where to start. Choose one for which you can name the first step and a tiny test.</li>
        <li>Use the <a href="#sources">official sample and past papers</a> with the allowed manual open. Check one extra case yourself before asking for feedback.</li>
      </ol>`),
  ]),
];
