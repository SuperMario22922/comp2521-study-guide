# Count vertices exactly distance k from a source

Exam 1 · Q3

Write `int countNodesAtDistance(Graph g, int src, int k)`. Return how many vertices are exactly `k` edges away from `src` by shortest path. The graph is directed and unweighted, `k` is nonnegative, and the source is at distance 0. Use the supplied `GraphNumVertices`, `GraphIsAdjacent`, and Queue operations. For edges 0 → 1, 0 → 2, 1 → 3 and 2 → 4, return 2 when `src = 0` and `k = 2`.

Edit [exercise.c](exercise.c). The supplied function signature and types are in [exercise.h](exercise.h).

Run `./autotest` from this folder or `./autotest --sanitize` to check memory use.

**Sample input**

Vertices 0 through 4; edges 0 → 1, 0 → 2, 1 → 3, 2 → 4; src 0, k 2

**Expected result**

`2`
