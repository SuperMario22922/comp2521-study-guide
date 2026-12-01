# Find the vertices outside directed cycles

For each vertex, write 0 if it lies on a directed cycle and 1 if it does not. A self-loop counts. A vertex that only leads to a cycle is outside it. Use GraphNumVertices and GraphIsAdjacent from Graph.h.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/directed](../support/directed/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Vertices 0 through 3
Edges 0 → 1, 1 → 2, 2 → 1, 2 → 3
```

Expected result

```text
[1, 0, 0, 1]
```

[Review the lesson](../../index.html#p-graphs/dfs-for-a-path-or-a-cycle)
