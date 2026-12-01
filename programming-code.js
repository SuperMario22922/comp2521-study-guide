const C_EXAMPLES = {};

function cExample(id, title, task, check, starter, code) {
  C_EXAMPLES[id] = { title, task, check, starter, code: code.trim() };
}

cExample("array-count", "Fill an output array", "Copy the even values into the supplied output array. Return how many slots you filled.", "Input `[4, 5, 0, 7]` writes `[4, 0]` and returns 2. Leave the other slots alone.", "The caller gives out room for at least n values.", `
int copyEvens(int values[], int n, int out[]) {
    int count = 0;
    for (int i = 0; i < n; i++) {
        if (values[i] % 2 == 0) {
            out[count] = values[i];
            count++;
        }
    }
    return count;
}
`);

cExample("new-node", "Allocate a node with malloc", "Allocate space for the struct and set both fields before returning the pointer.", "A node made with 4 has value 4 and next equal to NULL.", "Uses <stdlib.h> and the starter's struct node. The caller checks the returned pointer before using it.", `
struct node *makeNode(int value) {
    struct node *node = malloc(sizeof(struct node));
    if (node == NULL) {
        return NULL;
    }
    node->value = value;
    node->next = NULL;
    return node;
}
`);

cExample("append-value", "Append to a list with a tail", "Add a fresh node. Work out what has to change for the first append and for later appends.", "Starting with an empty list, add 4 and then 7. first points to 4, last points to 7, and 4 links to 7.", "Uses list.h with List, first, last, and the supplied newNode helper, as in 22T3 Q11.", `
void appendValue(List list, int value) {
    struct node *added = newNode(value);
    if (list->first == NULL) {
        list->first = added;
    } else {
        list->last->next = added;
    }
    list->last = added;
}
`);

cExample("list-walk", "Count rises in one linked list", "Count each adjacent pair where the second number is bigger. Move one node at a time so pairs can overlap.", "`[2, 4, 3, 5, 5]` gives 2. An empty or single-node list gives 0.", "Uses list.h with struct node, value, and next. The argument points to the first node.", `
int countRises(struct node *list) {
    int count = 0;
    struct node *curr = list;
    while (curr != NULL && curr->next != NULL) {
        if (curr->value < curr->next->value) {
            count++;
        }
        curr = curr->next;
    }
    return count;
}
`);

cExample("append-recursive", "Append two lists recursively", "Reuse the existing nodes. Join the second list onto the end of the first and return the head of the joined list.", "`[4, 2]` plus `[7]` gives `[4, 2, 7]`. When the first list is empty, return the second head directly.", "Matches the node-pointer form in sample Q1. Uses list.h and assumes separate input lists.", `
struct node *append(struct node *list1, struct node *list2) {
    if (list1 == NULL) {
        return list2;
    }
    list1->next = append(list1->next, list2);
    return list1;
}
`);

cExample("reverse-list", "Reverse the links", "Turn each next arrow around. Save the original next arrow before overwriting it.", "`[4, 2, 7]` returns the original 7 node, now linked to 2 and then 4.", "Uses the node-pointer form. If the starter also has a list wrapper, the old first becomes last and the returned node becomes first.", `
struct node *reverseList(struct node *list) {
    struct node *previous = NULL;
    struct node *curr = list;

    while (curr != NULL) {
        struct node *next = curr->next;
        curr->next = previous;
        previous = curr;
        curr = next;
    }
    return previous;
}
`);

cExample("merge-ordered", "Merge two already-sorted lists", "Make a new list. Advance the pointer from the list you copied from. Keep both values when they tie.", "`[1, 4]` and `[2, 4, 8]` produce `[1, 2, 4, 4, 8]`. Both input lists still have their original links.", "Uses the 21T2 Q12 list.h. That starter spells the wrapper pointer struct list *.", `
void appendValue(struct list *list, int value) {
    struct node *added = newNode(value);
    if (list->first == NULL) {
        list->first = added;
    } else {
        list->last->next = added;
    }
    list->last = added;
}

struct list *mergeOrdered(struct list *list1, struct list *list2) {
    struct list *result = ListNew();
    struct node *left = list1->first;
    struct node *right = list2->first;

    while (left != NULL && right != NULL) {
        if (left->value <= right->value) {
            appendValue(result, left->value);
            left = left->next;
        } else {
            appendValue(result, right->value);
            right = right->next;
        }
    }
    while (left != NULL) {
        appendValue(result, left->value);
        left = left->next;
    }
    while (right != NULL) {
        appendValue(result, right->value);
        right = right->next;
    }
    return result;
}
`);

cExample("longest-rise", "Save the longest rising run", "Keep the start and length of the current run. Save a new best as soon as it beats the old one.", "For `[2, 3, 0, 1, 2, 4]`, return the original 0 node. A later run of the same length keeps the earlier answer.", "Uses list.h with value and next, as in flas. This warm-up allows a one-node run. Check the paper's minimum length before adapting it.", `
struct node *longestRise(struct node *list) {
    if (list == NULL) {
        return NULL;
    }

    struct node *start = list;
    struct node *best = list;
    int length = 1;
    int bestLength = 1;

    struct node *curr = list;
    while (curr->next != NULL) {
        if (curr->value < curr->next->value) {
            length++;
            if (length > bestLength) {
                best = start;
                bestLength = length;
            }
        } else {
            start = curr->next;
            length = 1;
        }
        curr = curr->next;
    }
    return best;
}
`);

cExample("shortest-list", "Find and copy the shortest matching sublist", "Remember the latest start. At each matching end, compare that range with the best one. Copy the winner after the scan.", "In `[7, 4, 3, 7, 4, 7]`, start 4 and end 7 give the last `[4, 7]`. When start and end are equal, a single matching node works.", "Uses the 22T3 Q11 list.h. If there is no matching range, return the new empty list.", `
void appendValue(List list, int value) {
    struct node *added = newNode(value);
    if (list->first == NULL) {
        list->first = added;
    } else {
        list->last->next = added;
    }
    list->last = added;
}

List findShortestSublist(List list, int start, int end) {
    struct node *latestStart = NULL;
    struct node *bestStart = NULL;
    int length = 0;
    int bestLength = 0;

    struct node *curr = list->first;
    while (curr != NULL) {
        if (curr->value == start) {
            latestStart = curr;
            length = 0;
        }
        if (latestStart != NULL) {
            length++;
            if (curr->value == end && (bestStart == NULL || length < bestLength)) {
                bestStart = latestStart;
                bestLength = length;
            }
        }
        curr = curr->next;
    }

    List result = ListNew();
    curr = bestStart;
    int remaining = bestLength;
    while (remaining > 0) {
        appendValue(result, curr->value);
        curr = curr->next;
        remaining--;
    }
    return result;
}
`);

cExample("tree-counts", "Count nodes and leaves", "Decide what one call returns for the subtree it was given. Write the empty case before reading a child pointer.", "A root with two leaf children has 3 nodes and 2 leaves. NULL gives 0 in both functions.", "Works with the course BST headers that expose left and right. These functions never need the key field.", `
int countNodes(struct node *tree) {
    if (tree == NULL) {
        return 0;
    }
    return 1 + countNodes(tree->left) + countNodes(tree->right);
}

int countLeaves(struct node *tree) {
    if (tree == NULL) {
        return 0;
    }
    if (tree->left == NULL && tree->right == NULL) {
        return 1;
    }
    return countLeaves(tree->left) + countLeaves(tree->right);
}
`);

cExample("tree-levels", "Count at one level or past a cutoff", "For an exact level, count down one each time you step to a child. For a minimum leaf depth, keep going until you reach a leaf.", "A root with two leaf children has 1 node at level 0 and 2 at level 1. leafCount with minimum depth 2 returns 0.", "Both examples use left and right. BSTree and leafCount match 22T3 Q12's BSTree.h.", `
int countAtLevel(struct node *tree, int level) {
    if (tree == NULL || level < 0) {
        return 0;
    }
    if (level == 0) {
        return 1;
    }
    return countAtLevel(tree->left, level - 1) +
           countAtLevel(tree->right, level - 1);
}

int leafCount(BSTree tree, int pathLength) {
    if (tree == NULL) {
        return 0;
    }
    if (tree->left == NULL && tree->right == NULL) {
        return pathLength <= 0;
    }
    if (pathLength > 0) {
        pathLength--;
    }
    return leafCount(tree->left, pathLength) + leafCount(tree->right, pathLength);
}
`);

cExample("tree-balance", "Return height and count unbalanced nodes", "Get the child heights first. Count this node if they differ by more than one, then return this subtree's height.", "A three-node chain has height 2 and exactly 1 unbalanced node. An empty tree has height −1 and count 0.", "Uses <stdlib.h> for abs and NULL. Each call returns height and updates the count through its address.", `
int countWithHeight(struct node *tree, int *count) {
    if (tree == NULL) {
        return -1;
    }

    int left = countWithHeight(tree->left, count);
    int right = countWithHeight(tree->right, count);
    if (abs(left - right) > 1) {
        (*count)++;
    }
    if (left > right) {
        return 1 + left;
    }
    return 1 + right;
}

int countUnbalanced(struct node *tree) {
    int count = 0;
    countWithHeight(tree, &count);
    return count;
}
`);

cExample("equal-tree", "Check whether two BSTs match", "Compare the two nodes at the same position. Check the empty cases first, then the keys and both child pairs.", "Two empty trees match. Equal roots with a missing child on just one side do not match.", "Uses the 21T2 Q10 BSTree.h. The stored value is called key and the question returns an int.", `
int equalBST(struct node *tree1, struct node *tree2) {
    if (tree1 == NULL || tree2 == NULL) {
        return tree1 == tree2;
    }
    if (tree1->key != tree2->key) {
        return 0;
    }
    return equalBST(tree1->left, tree2->left) &&
           equalBST(tree1->right, tree2->right);
}
`);

cExample("tree-min-diff", "Find the closest keys at a level", "Visit the requested level left to right. Compare each key to the previous key you visited there.", "Left-to-right keys `[1, 4, 7, 12]` at the level give a minimum gap of 3. Less than two keys gives 0.", "Uses sample Q5's bst.h and key field. This int-return example assumes the smallest gap fits in an int.", `
struct levelGap {
    bool havePrevious;
    bool haveGap;
    int previous;
    long long best;
};

void visitLevel(struct node *tree, int level, struct levelGap *gap) {
    if (tree == NULL || level < 0) {
        return;
    }
    if (level > 0) {
        visitLevel(tree->left, level - 1, gap);
        visitLevel(tree->right, level - 1, gap);
        return;
    }

    if (gap->havePrevious) {
        long long difference = (long long)tree->key - gap->previous;
        if (!gap->haveGap || difference < gap->best) {
            gap->best = difference;
            gap->haveGap = true;
        }
    }
    gap->previous = tree->key;
    gap->havePrevious = true;
}

int minDiff(struct node *tree, int level) {
    struct levelGap gap = {false, false, 0, 0};
    visitLevel(tree, level, &gap);
    return gap.best;
}
`);

cExample("tree-traversal", "In-order and level-order traversal", "In-order visits left, root, right. Level order uses a queue to visit the root, then its children, then their children.", "Insert 7, 4, 12, 3, 11. In-order visits 3 4 7 11 12. Level order visits 7 4 12 3 11.", "Uses Lab 04 bst.h and Queue.h. This queue holds node pointers. In Lab 07 it holds integer vertex IDs.", `
void bstInOrder(struct node *tree) {
    if (tree == NULL) {
        return;
    }
    bstInOrder(tree->left);
    printf("%d ", tree->value);
    bstInOrder(tree->right);
}

void bstLevelOrder(struct node *tree) {
    if (tree == NULL) {
        return;
    }
    Queue queue = QueueNew();
    QueueEnqueue(queue, tree);
    while (!QueueIsEmpty(queue)) {
        struct node *curr = QueueDequeue(queue);
        printf("%d ", curr->value);
        if (curr->left != NULL) {
            QueueEnqueue(queue, curr->left);
        }
        if (curr->right != NULL) {
            QueueEnqueue(queue, curr->right);
        }
    }
    QueueFree(queue);
}
`);

cExample("bst-search-insert", "Search and insert in a BST", "Go left for a smaller value and right for a bigger one. On insertion, return the root of the changed subtree to reconnect it.", "Insert 7, then 4, then 9. Search finds 4 and misses 8. Inserting 7 again leaves the tree as it was.", "Uses the Lab 04 value field. Add <stdlib.h> if permitted and needed for malloc and exit. Save the returned root in the caller.", `
bool bstFind(struct node *tree, int value) {
    while (tree != NULL) {
        if (value == tree->value) {
            return true;
        }
        if (value < tree->value) {
            tree = tree->left;
        } else {
            tree = tree->right;
        }
    }
    return false;
}

struct node *bstInsert(struct node *tree, int value) {
    if (tree == NULL) {
        struct node *node = malloc(sizeof(struct node));
        if (node == NULL) {
            exit(EXIT_FAILURE);
        }
        node->value = value;
        node->left = NULL;
        node->right = NULL;
        return node;
    }

    if (value < tree->value) {
        tree->left = bstInsert(tree->left, value);
    } else if (value > tree->value) {
        tree->right = bstInsert(tree->right, value);
    }
    return tree;
}
`);

cExample("bst-delete", "Remove a BST key and reconnect the root", "For zero or one child, return the replacement directly. For two children, copy the smallest value from the right subtree and delete the original copy there.", "In a tree with root 7, left child 4 and right child 9, removing 7 gives root 9 with left child 4.", "Uses the Lab 04 value field and <stdlib.h>. Save the returned root with `tree = bstDelete(tree, value)`.", `
struct node *bstDelete(struct node *tree, int value) {
    if (tree == NULL) {
        return NULL;
    }

    if (value < tree->value) {
        tree->left = bstDelete(tree->left, value);
    } else if (value > tree->value) {
        tree->right = bstDelete(tree->right, value);
    } else {
        if (tree->left == NULL) {
            struct node *replacement = tree->right;
            free(tree);
            return replacement;
        }
        if (tree->right == NULL) {
            struct node *replacement = tree->left;
            free(tree);
            return replacement;
        }

        struct node *successor = tree->right;
        while (successor->left != NULL) {
            successor = successor->left;
        }
        tree->value = successor->value;
        tree->right = bstDelete(tree->right, successor->value);
    }
    return tree;
}
`);

cExample("degree-lists", "Count incoming and outgoing edges", "Scan each outgoing list once. Record the source and destination of each edge, then compare the two counts at every vertex.", "For `0 → 1` and `0 → 2`, vertex 0 has two outgoing edges and no incoming edges. The largest absolute difference is 2.", "Uses sample Q3's Graph.h, with `g->nV`, `g->edges` and struct adjNode. Uses <stdlib.h> for malloc, free, exit and abs.", `
int maxDegreeDiff(Graph g) {
    int nV = g->nV;
    int *in = malloc(nV * sizeof(int));
    int *out = malloc(nV * sizeof(int));
    if (in == NULL || out == NULL) {
        free(in);
        free(out);
        exit(EXIT_FAILURE);
    }
    for (int v = 0; v < nV; v++) {
        in[v] = 0;
        out[v] = 0;
    }

    for (int source = 0; source < nV; source++) {
        struct adjNode *edge = g->edges[source];
        while (edge != NULL) {
            out[source]++;
            in[edge->v]++;
            edge = edge->next;
        }
    }

    int best = 0;
    for (int v = 0; v < nV; v++) {
        int difference = abs(in[v] - out[v]);
        if (difference > best) {
            best = difference;
        }
    }
    free(in);
    free(out);
    return best;
}
`);

cExample("day-trip", "Fill the day-trip answer array", "A destination qualifies with one standard road, one fast road, or two fast roads. Write each destination once and skip the start.", "From 0, a standard road to 1 and fast roads 0–2 and 2–3 give destinations `[1, 2, 3]`.", "Uses sample Q4's Graph.h and its stdEdges and fastEdges matrices. Output is written in increasing vertex order.", `
int dayTrip(Graph g, Vertex start, Vertex out[]) {
    int count = 0;
    for (Vertex dest = 0; dest < g->nV; dest++) {
        if (dest == start) {
            continue;
        }
        bool reachable = g->stdEdges[start][dest] || g->fastEdges[start][dest];
        for (Vertex via = 0; !reachable && via < g->nV; via++) {
            if (g->fastEdges[start][via] && g->fastEdges[via][dest]) {
                reachable = true;
            }
        }
        if (reachable) {
            out[count] = dest;
            count++;
        }
    }
    return count;
}
`);

cExample("bfs", "BFS with the supplied queue", "Find how many edges it takes to get from start to each vertex. Set the distance before enqueueing so every vertex joins the queue once.", "With edges 0–1, 0–2, 1–3 and an isolated vertex 4, distances from 0 are `[0, 1, 1, 2, −1]`.", "Uses Lab 07's Graph.h, GraphAdjListRep.h and integer Queue.h. The caller supplies an int array of `g->nV` entries.", `
void bfsDistances(Graph g, int start, int distance[]) {
    for (int v = 0; v < g->nV; v++) {
        distance[v] = -1;
    }

    Queue queue = QueueNew();
    distance[start] = 0;
    QueueEnqueue(queue, start);

    while (!QueueIsEmpty(queue)) {
        int curr = QueueDequeue(queue);
        struct adjNode *edge = g->edges[curr];
        while (edge != NULL) {
            int next = edge->v;
            if (distance[next] == -1) {
                distance[next] = distance[curr] + 1;
                QueueEnqueue(queue, next);
            }
            edge = edge->next;
        }
    }
    QueueFree(queue);
}
`);

cExample("dfs", "Recursive DFS to find a path", "Return true as soon as a branch reaches the target. Mark each vertex before exploring its neighbours so a cycle cannot send you round forever.", "For edges 0–1 and 1–2, a search from 0 finds 2. It does not find an isolated 3.", "Uses Lab 07's Graph.h and GraphAdjListRep.h. Uses <stdlib.h>. The wrapper owns and frees the seen array.", `
bool visit(Graph g, int curr, int target, bool seen[]) {
    if (curr == target) {
        return true;
    }
    seen[curr] = true;
    struct adjNode *edge = g->edges[curr];
    while (edge != NULL) {
        if (!seen[edge->v] && visit(g, edge->v, target, seen)) {
            return true;
        }
        edge = edge->next;
    }
    return false;
}

bool hasPath(Graph g, int start, int target) {
    bool *seen = malloc(g->nV * sizeof(bool));
    if (seen == NULL) {
        exit(EXIT_FAILURE);
    }
    for (int v = 0; v < g->nV; v++) {
        seen[v] = false;
    }

    bool found = visit(g, start, target, seen);
    free(seen);
    return found;
}
`);

cExample("reverse-bfs", "Bounded reverse BFS with an array queue", "Work backwards from the target. Stop expanding a vertex when its distance equals the limit. Use the filled array to apply any extra rule in the question.", "For arrows `1 → 0`, `0 → 2` and `3 → 1`, target 0 and limit 1 give `[0, 1, −1, −1]`. Vertex 2 lies in the wrong direction.", "Uses 22T3 Q13's Graph.h, which exposes `g->nV` and `GraphIsAdjacent(g, source, destination)`. This is the reachability helper, before any follower-ranking rule.", `
void distancesToTarget(Graph g, Vertex target, int limit, int distance[]) {
    Vertex *queue = malloc(g->nV * sizeof(Vertex));
    if (queue == NULL) {
        exit(EXIT_FAILURE);
    }
    for (Vertex v = 0; v < g->nV; v++) {
        distance[v] = -1;
    }

    int front = 0;
    int end = 0;
    distance[target] = 0;
    queue[end++] = target;
    while (front < end) {
        Vertex curr = queue[front++];
        if (distance[curr] == limit) {
            continue;
        }
        for (Vertex prev = 0; prev < g->nV; prev++) {
            if (distance[prev] == -1 && GraphIsAdjacent(g, prev, curr)) {
                distance[prev] = distance[curr] + 1;
                queue[end++] = prev;
            }
        }
    }

    free(queue);
}
`);

cExample("cycle", "Detect a directed cycle with DFS", "Keep track of vertices on the current recursion path. An edge back to any of them closes a cycle.", "`0 → 1 → 2 → 0` has a cycle. `0 → 1`, `0 → 2` and `1 → 2` do not.", "Uses the directed matrix Graph.h from 22T3 Q13 and <stdlib.h>. Here 0 means unseen, 1 means on the current path, and 2 means finished.", `
bool visitForCycle(Graph g, Vertex curr, int state[]) {
    state[curr] = 1;
    for (Vertex next = 0; next < g->nV; next++) {
        if (!GraphIsAdjacent(g, curr, next)) {
            continue;
        }
        if (state[next] == 1) {
            return true;
        }
        if (state[next] == 0 && visitForCycle(g, next, state)) {
            return true;
        }
    }
    state[curr] = 2;
    return false;
}

bool hasDirectedCycle(Graph g) {
    int *state = malloc(g->nV * sizeof(int));
    if (state == NULL) {
        exit(EXIT_FAILURE);
    }
    for (Vertex v = 0; v < g->nV; v++) {
        state[v] = 0;
    }

    for (Vertex v = 0; v < g->nV; v++) {
        if (state[v] == 0 && visitForCycle(g, v, state)) {
            free(state);
            return true;
        }
    }
    free(state);
    return false;
}
`);

cExample("dijkstra", "Dijkstra with a scan for the next vertex", "Find the cheapest route from one start to every vertex. Pick the closest unfinished vertex. Try reaching each neighbour through it and keep any improvement.", "Edges 0–1 cost 7, 0–2 cost 2 and 2–1 cost 3. From 0, the distances are `[0, 5, 2]`. The predecessor of 1 is 2.", "Uses Lab 08's weighted Graph.h and <stdlib.h> and <math.h>. Its matrix uses weight zero for no edge. Both output arrays have room for `GraphNumVertices(g)` entries.", `
void dijkstra(Graph g, Vertex start, double distance[], int predecessor[]) {
    int nV = GraphNumVertices(g);
    bool *finished = malloc(nV * sizeof(bool));
    if (finished == NULL) {
        exit(EXIT_FAILURE);
    }
    for (Vertex v = 0; v < nV; v++) {
        distance[v] = INFINITY;
        predecessor[v] = -1;
        finished[v] = false;
    }
    distance[start] = 0;

    for (int step = 0; step < nV; step++) {
        Vertex curr = -1;
        double closest = INFINITY;
        for (Vertex v = 0; v < nV; v++) {
            if (!finished[v] && distance[v] < closest) {
                curr = v;
                closest = distance[v];
            }
        }
        if (curr == -1) {
            break;
        }
        finished[curr] = true;

        for (Vertex next = 0; next < nV; next++) {
            double weight = GraphIsAdjacent(g, curr, next);
            if (weight <= 0 || finished[next]) {
                continue;
            }
            double via = distance[curr] + weight;
            if (via < distance[next]) {
                distance[next] = via;
                predecessor[next] = curr;
            }
        }
    }
    free(finished);
}
`);

cExample("prim", "Prim with the Lab 08 priority queue", "Grow one tree from vertex 0. Queue edges leading out of each new vertex. When you pull an edge out, skip it if its destination already joined the tree.", "With edges 0–1 (7), 0–2 (2), 1–2 (3), the tree contains 0–2 and 2–1, total weight 5. A disconnected graph gives NULL.", "Uses Lab 08 Graph.h, Pq.h and <stdlib.h>. In Graph.c, put addFrontier above GraphMst and replace the existing GraphMst function. The result is a new graph.", `
void addFrontier(Graph g, Vertex from, bool inTree[], Pq queue) {
    int nV = GraphNumVertices(g);
    for (Vertex to = 0; to < nV; to++) {
        double weight = GraphIsAdjacent(g, from, to);
        if (!inTree[to] && weight > 0) {
            struct edge edge = {from, to, weight};
            PqInsert(queue, edge);
        }
    }
}

Graph GraphMst(Graph g) {
    int nV = GraphNumVertices(g);
    Graph result = GraphNew(nV);
    bool *inTree = malloc(nV * sizeof(bool));
    if (inTree == NULL) {
        GraphFree(result);
        return NULL;
    }
    for (Vertex v = 0; v < nV; v++) {
        inTree[v] = false;
    }

    Pq queue = PqNew();
    inTree[0] = true;
    addFrontier(g, 0, inTree, queue);
    int added = 0;
    while (!PqIsEmpty(queue) && added < nV - 1) {
        struct edge edge = PqExtract(queue);
        if (inTree[edge.w]) {
            continue;
        }
        GraphInsertEdge(result, edge);
        added++;
        inTree[edge.w] = true;
        addFrontier(g, edge.w, inTree, queue);
    }

    PqFree(queue);
    free(inTree);
    if (added != nV - 1) {
        GraphFree(result);
        return NULL;
    }
    return result;
}
`);

cExample("kruskal", "Kruskal with a DFS cycle check", "Put every undirected edge into the min priority queue once. Take edges cheapest first. Keep one only when its endpoints are in different parts of the current result.", "If 0–1 costs 1, 1–2 costs 2 and 0–2 costs 3, keep the first two. If there is still another vertex to connect, the third edge is rejected because 0 and 2 are already connected.", "Uses Lab 08 Graph.h, Pq.h and <stdlib.h>. This is the manual's path-check version with the lab's priority queue. To substitute it for Prim in Lab 08, give it the required GraphMst name.", `
bool connected(Graph mst, Vertex from, Vertex target, bool seen[]) {
    if (from == target) {
        return true;
    }
    seen[from] = true;
    int nV = GraphNumVertices(mst);
    for (Vertex to = 0; to < nV; to++) {
        if (!seen[to] && GraphIsAdjacent(mst, from, to) > 0) {
            if (connected(mst, to, target, seen)) {
                return true;
            }
        }
    }
    return false;
}

Graph kruskalMst(Graph g) {
    int nV = GraphNumVertices(g);
    Graph result = GraphNew(nV);
    bool *seen = malloc(nV * sizeof(bool));
    if (seen == NULL) {
        GraphFree(result);
        return NULL;
    }

    Pq queue = PqNew();
    for (Vertex from = 0; from < nV; from++) {
        for (Vertex to = from + 1; to < nV; to++) {
            double weight = GraphIsAdjacent(g, from, to);
            if (weight > 0) {
                struct edge edge = {from, to, weight};
                PqInsert(queue, edge);
            }
        }
    }

    int added = 0;
    while (!PqIsEmpty(queue) && added < nV - 1) {
        struct edge edge = PqExtract(queue);
        for (Vertex v = 0; v < nV; v++) {
            seen[v] = false;
        }
        if (!connected(result, edge.v, edge.w, seen)) {
            GraphInsertEdge(result, edge);
            added++;
        }
    }

    PqFree(queue);
    free(seen);
    if (added != nV - 1) {
        GraphFree(result);
        return NULL;
    }
    return result;
}
`);

cExample("basic-sorts", "Selection, bubble-up, and insertion sort", "Write one pass of each sort. Selection moves the smallest remaining item left. Bubble-up pushes the biggest remaining item right. Insertion grows a sorted prefix.", "Each function sorts `[4, 2, 1, 3]` into `[1, 2, 3, 4]`. After one bubble-up pass the array is `[2, 1, 3, 4]`.", "Plain int arrays. Bubble sort stops early if a pass makes no swaps.", `
void swap(int items[], int i, int j) {
    int saved = items[i];
    items[i] = items[j];
    items[j] = saved;
}

void selectionSort(int items[], int n) {
    for (int first = 0; first < n - 1; first++) {
        int smallest = first;
        for (int i = first + 1; i < n; i++) {
            if (items[i] < items[smallest]) {
                smallest = i;
            }
        }
        swap(items, first, smallest);
    }
}

void bubbleSort(int items[], int n) {
    for (int last = n - 1; last > 0; last--) {
        int swapped = 0;
        for (int i = 0; i < last; i++) {
            if (items[i] > items[i + 1]) {
                swap(items, i, i + 1);
                swapped = 1;
            }
        }
        if (!swapped) {
            return;
        }
    }
}

void insertionSort(int items[], int n) {
    for (int i = 1; i < n; i++) {
        int value = items[i];
        int gap = i;
        while (gap > 0 && items[gap - 1] > value) {
            items[gap] = items[gap - 1];
            gap--;
        }
        items[gap] = value;
    }
}
`);

cExample("merge-sort", "Top-down and bottom-up mergesort", "Top-down splits before merging. Bottom-up starts with single items, then merges runs of width 1, 2, 4, and so on. Both use the same merge helper.", "`[4, 2, 1, 3, 7]` splits into `[4, 2, 1]` and `[3, 7]` and finishes as `[1, 2, 3, 4, 7]`.", "Uses <stdlib.h>. lo and hi are inclusive. For a whole array of length n, call `mergeSort(items, 0, n - 1)`. On ties take from the left first.", `
void merge(int items[], int lo, int mid, int hi) {
    int length = hi - lo + 1;
    int *temporary = malloc(length * sizeof(int));
    if (temporary == NULL) {
        exit(EXIT_FAILURE);
    }

    int left = lo;
    int right = mid + 1;
    int count = 0;
    while (left <= mid && right <= hi) {
        if (items[left] <= items[right]) {
            temporary[count++] = items[left++];
        } else {
            temporary[count++] = items[right++];
        }
    }
    while (left <= mid) {
        temporary[count++] = items[left++];
    }
    while (right <= hi) {
        temporary[count++] = items[right++];
    }

    for (int i = 0; i < length; i++) {
        items[lo + i] = temporary[i];
    }
    free(temporary);
}

void mergeSort(int items[], int lo, int hi) {
    if (lo >= hi) {
        return;
    }
    int mid = lo + (hi - lo) / 2;
    mergeSort(items, lo, mid);
    mergeSort(items, mid + 1, hi);
    merge(items, lo, mid, hi);
}

void mergeSortBottomUp(int items[], int n) {
    for (int width = 1; width < n; ) {
        int lo = 0;
        while (n - lo > width) {
            int right = lo + width;
            int rightLength = n - right;
            if (rightLength > width) {
                rightLength = width;
            }
            merge(items, lo, right - 1, right + rightLength - 1);
            lo = right + rightLength;
        }
        if (width >= n - width) {
            break;
        }
        width *= 2;
    }
}
`);

cExample("quick-sort", "Naïve quicksort with two scans", "Pick the first value. Run scans in from both sides and swap an out-of-place pair. Put the pivot in its final position, then sort the two sides separately.", "For `[4, 7, 8, 2, 1, 6]`, the first partition gives `[2, 1, 4, 8, 7, 6]`. The recursive calls finish the two sides.", "Uses the lecture's first-pivot, two-scan version with plain ints. Call `quickSort(items, 0, n - 1)`. The manual also has the median-of-three version.", `
void swap(int items[], int i, int j) {
    int saved = items[i];
    items[i] = items[j];
    items[j] = saved;
}

int partition(int items[], int lo, int hi) {
    int pivot = items[lo];
    int left = lo + 1;
    int right = hi;
    while (left < right) {
        while (left < right && items[left] <= pivot) {
            left++;
        }
        while (left < right && items[right] >= pivot) {
            right--;
        }
        if (left < right) {
            swap(items, left, right);
        }
    }
    if (items[left] > pivot) {
        left--;
    }
    swap(items, lo, left);
    return left;
}

void quickSort(int items[], int lo, int hi) {
    if (lo >= hi) {
        return;
    }
    int pivot = partition(items, lo, hi);
    quickSort(items, lo, pivot - 1);
    quickSort(items, pivot + 1, hi);
}
`);

cExample("heap-sort", "Fix a max heap and sort in place", "Push an out-of-place root down by swapping with its larger child. For heapsort, move the biggest item to the end, then repair the shorter heap.", "`[4, 2, 1, 3]` becomes `[1, 2, 3, 4]`. Fixing down `[3, 7, 5]` alone puts 7 at the root.", "Heapsort uses the original int array, so this heap starts at index 0, as on slide 119. The children of index i are `2*i + 1` and `2*i + 2`.", `
void swap(int items[], int i, int j) {
    int saved = items[i];
    items[i] = items[j];
    items[j] = saved;
}

void fixDown(int items[], int root, int size) {
    while (root < size / 2) {
        int child = 2 * root + 1;
        if (child + 1 < size && items[child + 1] > items[child]) {
            child++;
        }
        if (items[root] >= items[child]) {
            return;
        }
        swap(items, root, child);
        root = child;
    }
}

void heapSort(int items[], int n) {
    for (int root = n / 2 - 1; root >= 0; root--) {
        fixDown(items, root, n);
    }
    for (int end = n - 1; end > 0; end--) {
        swap(items, 0, end);
        fixDown(items, 0, end);
    }
}
`);

cExample("radix-sort", "LSD radix sort for nonnegative integers", "Sort by ones, then tens, then the remaining digits. On each pass keep equal digits in their earlier order by writing them into each digit's output range from left to right.", "`[24, 11, 22, 13]` becomes `[11, 22, 13, 24]` after ones, then `[11, 13, 22, 24]` after tens.", "Uses base 10, int keys of at least zero and <stdlib.h>. The positions array holds the next place to write for each digit.", `
void radixSort(int items[], int n) {
    if (n < 2) {
        return;
    }
    int largest = items[0];
    for (int i = 1; i < n; i++) {
        if (items[i] > largest) {
            largest = items[i];
        }
    }

    int *temporary = malloc(n * sizeof(int));
    if (temporary == NULL) {
        exit(EXIT_FAILURE);
    }
    for (int place = 1; ; place *= 10) {
        int counts[10] = {0};
        int positions[10] = {0};
        for (int i = 0; i < n; i++) {
            int digit = (items[i] / place) % 10;
            counts[digit]++;
        }
        for (int digit = 1; digit < 10; digit++) {
            positions[digit] = positions[digit - 1] + counts[digit - 1];
        }
        for (int i = 0; i < n; i++) {
            int digit = (items[i] / place) % 10;
            temporary[positions[digit]++] = items[i];
        }
        for (int i = 0; i < n; i++) {
            items[i] = temporary[i];
        }
        if (largest / place < 10) {
            break;
        }
    }
    free(temporary);
}
`);

cExample("hash-frequencies", "Count frequencies with the supplied hash table", "Look up how many times the value has appeared so far. Store that count plus one. The returned table belongs to the caller.", "For `[3, 5, 3, 3]`, the values stored under keys 3 and 5 are 3 and 1. An empty input gives an empty table.", "Uses Lab 09 HashTable.h with nonnegative item values. HashTableInsert updates the value when the key already exists.", `
HashTable countFrequencies(int items[], int n) {
    HashTable counts = HashTableNew();

    for (int i = 0; i < n; i++) {
        int key = items[i];
        int soFar = HashTableGetOrDefault(counts, key, 0);
        HashTableInsert(counts, key, soFar + 1);
    }

    return counts;
}
`);

cExample("hash-two-sum", "Two Sum with a table of earlier values", "For each value, check if the number it needs to reach the target appeared earlier. Only insert the current value after checking.", "`[12, 6, 3, 3, 7, 8]` with target 6 succeeds on the second 3. `[3]` on its own fails.", "Uses Lab 09 HashTable.h with nonnegative item values. Skip a negative complement since it cannot appear in this input.", `
bool twoSum(int items[], int n, int target) {
    HashTable seen = HashTableNew();

    for (int i = 0; i < n; i++) {
        if (items[i] <= target &&
            HashTableContains(seen, target - items[i])) {
            HashTableFree(seen);
            return true;
        }
        HashTableInsert(seen, items[i], 1);
    }

    HashTableFree(seen);
    return false;
}
`);

cExample("bst-rotate", "Rotate a subtree left or right", "Move a child up. Save the middle subtree by attaching it to the old root before linking the old root below the new root.", "Rotate right at 8 with left child 4 and middle subtree rooted at 6. The new root is 4, its right child is 8, and 8's left child is 6.", "Uses left and right from the course BST headers. Use the returned root to replace that subtree. These examples assume the child needed for the rotation exists.", `
struct node *rotateRight(struct node *root) {
    struct node *newRoot = root->left;
    root->left = newRoot->right;
    newRoot->right = root;
    return newRoot;
}

struct node *rotateLeft(struct node *root) {
    struct node *newRoot = root->right;
    root->right = newRoot->left;
    newRoot->left = root;
    return newRoot;
}
`);

cExample("tree-stack", "Iterative pre-order with a stack", "Pop a node and visit it. Push the right child first so the left child is the next one popped.", "For root 7, left child 4 with left child 3, and right child 12, print 7 4 3 12.", "Uses Lab 04 bst.h and Stack.h. Stack items hold node pointers. Keep the starter's printing format if it specifies one.", `
void bstIterativePreOrder(struct node *tree) {
    if (tree == NULL) {
        return;
    }
    Stack stack = StackNew();
    StackPush(stack, tree);

    while (!StackIsEmpty(stack)) {
        struct node *curr = StackPop(stack);
        printf("%d ", curr->value);
        if (curr->right != NULL) {
            StackPush(stack, curr->right);
        }
        if (curr->left != NULL) {
            StackPush(stack, curr->left);
        }
    }
    StackFree(stack);
}
`);

cExample("graph-path", "Recover a path from predecessors", "Follow parent links from the target back to the start. That counts the vertices. Then walk backwards again while filling the answer from right to left.", "With start 0 and predecessors `[-1, 2, 0]`, the path to 1 is `[0, 2, 1]`. It has 3 vertices and 2 edges.", "Use a predecessor array produced by BFS or Dijkstra. Unreachable vertices have predecessor −1. The caller gives path room for at least one slot per vertex.", `
int buildPath(int predecessor[], int start, int target, int path[]) {
    int length = 1;
    int curr = target;
    while (curr != start) {
        curr = predecessor[curr];
        if (curr == -1) {
            return 0;
        }
        length++;
    }

    curr = target;
    for (int i = length - 1; i > 0; i--) {
        path[i] = curr;
        curr = predecessor[curr];
    }
    path[0] = start;
    return length;
}
`);
