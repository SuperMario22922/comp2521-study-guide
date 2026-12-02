function practice(title, topic, prompt, answer, lessonId, drawing = null, hint = "", exerciseId = "") {
  return { title, topic, prompt, answer, lessonId, drawing, hint, exerciseId };
}

const PRACTICE = {
  theory: [
    practice("Loop body cost", "Big O", "The outer index takes values 0 to n−1. For outer index i, an inner loop calls an O(n) operation i times. Give the worst-case Big O and explain it.", "The body executes 0 + 1 + … + (n−1) times, which is O(n²). Multiply by the O(n) cost specified for each call to get O(n³).", "t-basics", "", "Count calls before charging for one call."),
    practice("Two very unequal subproblems", "Big O", "Splitting size n into 4 and n−4 costs O(n). Size 4 takes constant work to solve and combining costs O(1). Give the overall cost.", "The large problem shrinks by 4 each time. The split costs add as n + (n−4) + (n−8) + … . There are O(n) terms and the sum is O(n²).", "t-basics"),
    practice("Three sorts, three first passes", "Sorting", "On [5, 3, 1, 4, 2], write the result after the first pass of selection, left-to-right bubble-up and insertion. For insertion, insert only the second item.", "Selection gives [1, 3, 5, 4, 2]. Bubble-up gives [3, 1, 4, 2, 5]. Insertion gives [3, 5, 1, 4, 2]. Selection moves the minimum. Bubble-up moves the maximum. Insertion grows the sorted prefix.", "t-sorts", "", "Predict which section is finished after the pass."),
    practice("Tied records", "Stability", "Selection sort on [2a, 2b, 1] swaps the minimum into the first position. Show what this says about stability.", "The first swap gives [1, 2b, 2a]. The two records with key 2 changed order, so this version is unstable.", "t-sorts"),
    practice("A short merge run", "Merge sort", "Run two passes of bottom-up mergesort on [9, 4, 2, 6, 3]. Write the sorted runs after each pass.", "Width 1 gives [4, 9], [2, 6], [3]. Width 2 gives [2, 4, 6, 9], [3]. The final singleton waits until width 4.", "t-sorts/merge-sort-both-ways"),
    practice("Why radix keeps ties", "Radix", "Trace LSD radix sort on [24, 11, 22, 13]. Why do equal tens digits have to stay in arrival order?", "The ones pass gives [11, 22, 13, 24]. The tens pass gives [11, 13, 22, 24]. Within each tens bucket, the earlier ones ordering is already right.", "t-sorts/radix-counting-bucket-and-shell-sort"),
    practice("Read the traversal", "BST", "Insert the distinct keys 6, 3, 9, 2, 4 into an empty BST. Write the pre-order, in-order, and post-order traversals.", "Pre-order is [6, 3, 2, 4, 9]. In-order is [2, 3, 4, 6, 9]. Post-order is [2, 4, 3, 9, 6]. Draw the root and both subtrees before reading the order.", "t-trees/tree-words-and-traversals"),
    practice("A bend to the right", "AVL", "Insert 10, 30, 20 into an empty AVL tree. Give the rotations, in order, and the new root.", "Rotate right at 30. Then rotate left at 10. The new root is 20, with 10 and 30 as its children.", "t-trees/avl-cases"),
    practice("Read two graph representations", "Graphs", "For the graph below, give matrix row 2 and the in-degree of vertex 1.", "Row 2 is [0, 1, 0]. The in-degree of 1 is 1, from 2.", "t-graphs", diagram([["0", 100, 111], ["2", 238, 111], ["1", 376, 111]], [["0", "2"], ["2", "1"]], { directed: true })),
    practice("Settle the next vertex", "Dijkstra", "Start at A in the undirected graph below. Give the settle order, final distances in A, B, C, D order, and D’s predecessor.", "Settle A, C, B, D. Final distances are [0, 5, 2, 6]. D’s predecessor is B because reaching B costs 5 and B–D costs 1.", "t-paths/dijkstra-from-a-single-source", diagram(weightNodes, [["A", "B", 7], ["A", "C", 2], ["C", "B", 3], ["B", "D", 1], ["C", "D", 8]]), "On the first step relax all edges leaving A."),
    practice("Spot the MST algorithm", "Prim and Kruskal", "Partway through building a minimum spanning tree, only the two highlighted edges have been accepted so far. Which algorithm could be at this stage, and why?", "Kruskal is consistent because it can connect separate groups during construction. Prim always extends its single connected tree.", "t-mst", diagram(mstNodes, mstEdges, { doneEdges: ["A|B", "C|D"] })),
    practice("Reach through a stopover", "Warshall", "The graph has edges A → B and B → C. If its reachability matrix starts from just the edges, what new entry becomes true after considering B?", "The entry for row A and column C becomes true. The two available route legs join through B.", "t-paths/warshalls-transitive-closure"),
    practice("Wrap and delete", "Hashing", "With size 7 and hash key % 7, insert 6, 13 and 20 using linear probing. Delete 13 with a tombstone. Which slots does a search for 20 inspect?", "They land at slots 6, 0, and 1. A search goes 6, 0, then 1. It continues past the deleted marker at 0.", "t-hash/linear-probing-and-deletion"),
    practice("Remove a heap root", "Heap", "Remove the minimum from this min heap. After fixing down, write the occupied slots in order, starting at index 1.", "Move 7 to index 1. Its smaller child is 4 at index 3, so swap them. The occupied indices 1 to 4 now contain [4, 5, 7, 9].", "t-heaps/insert-and-remove", heapPicture([2, 5, 4, 9, 7])),
    practice("A word and its longer version", "Tries", "A trie stores in, ink and inn. Delete in. Which paths and word marks are needed afterwards?", "Keep the path through i and n for the two longer words. Clear the mark at the node for in. Keep the marks at ink and inn.", "t-tries"),
  ],
  programming: [
    practice("Make the first node", "List scaffold", "Starting with List list = ListNew(), write the statements to add a node containing 4. Describe what each pointer points to.", "Call newNode(4). Point both list->first and list->last at that node. Its next field is NULL from newNode.", "p-pointers", "", "Which node is both first and last in a one-node list?"),
    practice("Append to an existing list", "Pointers", "The list holds [4, 7]. You have allocated a new node called added containing 9. Write the two pointer assignments, in order.", "Set list->last->next = added, then list->last = added. The first assignment updates node 7. The second moves the tail pointer.", "p-pointers/append-one-value-to-an-output-list", diagram(list3, listEdges.slice(0, 1), { directed: true, active: ["9"] })),
    practice("Read two nodes safely", "List loop", "You need to compare curr->value and curr->next->value. Which condition can guard the loop? What happens when the list has one node?", "Use curr != NULL && curr->next != NULL. C checks curr first. A single node has a NULL next, so the loop runs zero times.", "p-lists/walk-count-search-or-relink"),
    practice("Keep two equal values", "Merge", "Merge [2, 3] and [2, 4] into a new list. After picking the first 2 from the left, which values are compared next?", "The next comparison is 3 against the 2 on the right. Only the input that supplied the last item advances. The result is [2, 2, 3, 4].", "p-lists/a-new-sorted-list"),
    practice("Run at the tail", "Best so far", "Trace the run lengths for [2, 3, 0, 1, 2, 4]. Which node should flas return?", "The first run has two nodes. The second has four and reaches the final node. Return the original node with value 0 at index 2.", "p-lists/current-candidate-and-best-answer"),
    practice("Shortest range has both endpoints", "List copy", "Find the shortest range that starts with 4 and ends with 7 in [7, 4, 3, 7, 4, 7]. Give the copy and its length.", "The leading 7 comes before a start. The first valid range has length 3. The final two nodes [4, 7] are a shorter range, so copy those two nodes.", "p-lists/current-candidate-and-best-answer"),
    practice("Return a count at a leaf", "Tree recursion", "Write down the return values for NULL, a qualifying leaf, a leaf below the minimum depth, and an internal node in leafCount.", "NULL returns 0. A qualifying leaf returns 1. A leaf that is too shallow returns 0. An internal node adds the two child results, passing depth + 1 to each. The requested cutoff stays fixed.", "p-trees/add-a-depth-or-height-condition"),
    practice("Compare both sides", "Trees", "Two tree roots have equal keys. The left pair of subtrees matches. The right pair has one missing node. What should the root call return and how do the recursive results combine?", "Return false. Exactly one missing node makes that pair false. Combine the two matching-pair results with &&.", "p-trees/compare-two-trees-or-collect-selected-keys"),
    practice("The arrow knows its destination", "Graph representation", "In g->edges[3], the first node contains v = 1. Say what edge this represents and which two degree counts increase.", "The edge goes from 3 to 1. Increase outDegree[3] and inDegree[1]. The array index is the source and the node stores the destination.", "p-graphs/walk-an-adjacency-list"),
    practice("Search the right direction", "Graphs", "For target 0 and limit 1, graph edges are 1 → 0, 0 → 2 and 3 → 1. Which other vertices qualify? Say how you would test adjacency in your first search step.", "Only 1 reaches 0 in one edge. For each candidate, use GraphIsAdjacent(g, candidate, 0) if that is the starter API. 2 is reached from 0 in the wrong direction, and 3 needs two edges.", "p-graphs/reachability-with-a-queue-or-recursion"),
    practice("Write a distance BFS", "Write C", "Write bfsDistances for edges 0–1, 0–2, 1–3 and isolated vertex 4. Mark a vertex before adding it to the queue. What should the caller’s array contain?", "From 0 the array is [0, 1, 1, 2, −1]. Use −1 for unseen, which also tells you whether a vertex is already queued. Open the lesson for the full C.", "p-graphs/bfs-with-the-course-queue"),
    practice("Write one Dijkstra update", "Write C", "You settled vertex 2 at distance 2. The edge from 2 to 1 costs 3, and the old distance to 1 is 7. Write the C that decides whether to replace the distance and predecessor.", "2 + 3 is smaller than 7, so write 5 to distance[1] and 2 to predecessor[1]. Use a strict less-than comparison. Open the lesson for the full loop.", "p-weighted/dijkstra-for-shortest-paths"),
    practice("Build the MST with Prim", "Write C", "Write the priority-queue loop for edges 0–1 (7), 0–2 (2), and 1–2 (3), starting at 0. Which edges does it accept?", "Pop and accept 0–2, then pop and accept 2–1. The tree now has two edges, total weight 5. Only add an edge when its destination has not joined yet.", "p-weighted/prim-to-grow-one-tree"),
    practice("Reject an edge with Kruskal", "Write C", "Suppose 0–1 and 1–2 are already in the result. The next edge is 0–2. What should a DFS check before you insert it?", "The DFS checks whether 0 already reaches 2 in the result. It does, so skip that edge. The full C shows how to reset seen before the next test.", "p-weighted/kruskal-to-join-separate-parts"),
    practice("Count sorted pairs in a linked list", "Exam 1 · Q1",
      "Write `int countSortedPairs(struct node *list)`. Count adjacent pairs where the first value is less than or equal to the second. Return 0 for an empty or one-node list. Use no arrays or loops. For example, [4, 4, 3, 5] gives 2.",
      {
        text: "Recurse to the next node after checking each pair. This takes `O(n)` time.",
        code: `
void countSortedPairsHelper(struct node *list, int *count);

int countSortedPairs(struct node *list) {
    int count = 0;

    countSortedPairsHelper(list, &count);

    return count;
}

void countSortedPairsHelper(struct node *list, int *count) {
    if (list == NULL) {
        return;
    }

    if (list->next == NULL) {
        return;
    }

    if (list->value <= list->next->value) {
        *count = *count + 1;
    }

    countSortedPairsHelper(list->next, count);
}
`,
      }, "p-lists/walk-count-search-or-relink", null, "", "31-count-sorted-pairs"),
    practice("Count nodes outside a range in a BST", "Exam 1 · Q2",
      "Write `int countOutsideRange(struct node *t, int lo, int hi)`. Count nodes with `value <= lo` or `value >= hi`. Count a node once even if it satisfies both conditions. For example, for a BST containing [2, 4, 7, 10, 13] with `lo = 4` and `hi = 10`, return 4.",
      {
        text: "Check the current node and visit both subtrees. The boundary values count, and the traversal takes `O(n)` time.",
        code: `
void countOutsideRangeHelper(struct node *t, int lo, int hi, int *count);

int countOutsideRange(struct node *t, int lo, int hi) {
    int count = 0;

    countOutsideRangeHelper(t, lo, hi, &count);

    return count;
}

void countOutsideRangeHelper(struct node *t, int lo, int hi, int *count) {
    if (t == NULL) {
        return;
    }

    if (t->value <= lo || t->value >= hi) {
        *count = *count + 1;
    }

    countOutsideRangeHelper(t->left, lo, hi, count);
    countOutsideRangeHelper(t->right, lo, hi, count);
}
`,
      }, "p-trees/counting-all-nodes-or-only-leaves", null, "", "32-count-outside-range"),
    practice("Count vertices exactly distance k from a source", "Exam 1 · Q3",
      "Write `int countNodesAtDistance(Graph g, int src, int k)`. Return how many vertices are exactly `k` edges away from `src` by shortest path. The graph is directed and unweighted, `k` is nonnegative, and the source is at distance 0. Use the supplied `GraphNumVertices`, `GraphIsAdjacent`, and Queue operations. For edges 0 → 1, 0 → 2, 1 → 3 and 2 → 4, return 2 when `src = 0` and `k = 2`.",
      {
        text: "Use BFS to record the distance to every reachable vertex, then count entries equal to `k`. With an adjacency matrix this takes `O(V²)` time.",
        code: `
int countNodesAtDistance(Graph g, int src, int k) {
    int *dist = malloc(sizeof(int) * GraphNumVertices(g));

    for (int i = 0; i < GraphNumVertices(g); i++) {
        dist[i] = -1;
    }

    Queue q = QueueNew();

    dist[src] = 0;
    QueueEnqueue(q, src);

    while (QueueSize(q) > 0) {
        int removed = QueueDequeue(q);

        for (int destination = 0; destination < GraphNumVertices(g); destination++) {

            if (GraphIsAdjacent(g, removed, destination) && dist[destination] == -1) {
                dist[destination] = dist[removed] + 1;
                QueueEnqueue(q, destination);
            }
        }
    }

    int count = 0;

    for (int i = 0; i < GraphNumVertices(g); i++) {
        if (dist[i] == k) {
            count++;
        }
    }

    free(dist);
    QueueFree(q);

    return count;
}
`,
      }, "p-graphs/bfs-with-the-course-queue", null, "", "33-count-nodes-at-distance"),
    practice("Recursively delete adjacent duplicates", "Exam 2 · Q1",
      "Write `struct node *listDeleteDuplicates(struct node *list)`. Recursively remove and free consecutive duplicates, leaving the first node of each run. Keep the list order and return the head. For example, [4, 4, 3, 4] becomes [4, 3, 4].",
      {
        text: "After deleting the next node, recurse from the current node again so it can remove another duplicate in the same run. This takes `O(n)` time.",
        code: `
struct node *listDeleteDuplicates(struct node *list) {
    if (list == NULL) {
        return NULL;
    }

    if (list->next == NULL) {
        return list;
    }

    // Delete the next node if it is a duplicate
    if (list->value == list->next->value) {
        struct node *temp = list->next;
        list->next = list->next->next;
        free(temp);

        listDeleteDuplicates(list);
    } else {
        listDeleteDuplicates(list->next);
    }

    return list;
}
`,
      }, "p-lists/walk-count-search-or-relink", null, "", "34-delete-adjacent-duplicates"),
    practice("Check whether a queue is palindromic", "Exam 2 · Q2",
      "Write `bool QueueIsPalindromic(Queue q)`. Return true if the values read from the front to the back are the same when read in reverse. You may use loops, arrays, and `malloc`, and your function may empty the queue. An empty queue is palindromic.",
      {
        text: "Dequeue the values into an array, build the reversed array, and compare the two. This takes `O(n)` time and `O(n)` extra space.",
        code: `
bool QueueIsPalindromic(Queue q) {
    int n = QueueSize(q);
    int *arr = malloc(sizeof(int) * n);
    int index = 0;

    // Copy queue into array
    while (QueueSize(q) > 0) {
        int removed = QueueDequeue(q);
        arr[index] = removed;
        index++;
    }

    // Make reversed array
    int *reversed_arr = malloc(sizeof(int) * n);

    for (int i = 0; i < index; i++) {
        reversed_arr[i] = arr[index - i - 1];
    }

    // Compare both arrays
    for (int i = 0; i < index; i++) {
        if (arr[i] != reversed_arr[i]) {
            free(arr);
            free(reversed_arr);
            return false;
        }
    }

    free(arr);
    free(reversed_arr);

    return true;
}
`,
      }, "t-adts/stack-and-queue", null, "", "35-queue-palindrome"),
    practice("Count nodes with exactly one child in a BST", "Exam 2 · Q3",
      "Write `int countOneChild(struct node *t)`. Count nodes that have a left child only or a right child only. For example, insert [7, 4, 12, 3, 11] into an empty BST. The answer is 2 because 4 and 12 each have one child.",
      {
        text: "Count the current node if exactly one child is present, then recurse into both subtrees. This takes `O(n)` time.",
        code: `
void countOneChildHelper(struct node *t, int *count);

int countOneChild(struct node *t) {
    int count = 0;

    countOneChildHelper(t, &count);

    return count;
}

void countOneChildHelper(struct node *t, int *count) {
    if (t == NULL) {
        return;
    }

    // Only has a right child
    if (t->left == NULL && t->right != NULL) {
        *count = *count + 1;
    }

    // Only has a left child
    if (t->left != NULL && t->right == NULL) {
        *count = *count + 1;
    }

    countOneChildHelper(t->left, count);
    countOneChildHelper(t->right, count);
}
`,
      }, "p-trees/counting-all-nodes-or-only-leaves", null, "", "36-count-one-child"),
  ],
};
