# Find the largest in-degree and out-degree gap

Return the biggest absolute difference between a vertex’s incoming and outgoing edge counts. Use g->edges[source] to walk its outgoing list. Try to scan each edge once.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/adj-list](../support/adj-list/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Vertices 0 through 2
Edges 0 → 1, 0 → 2
```

Expected result

```text
2
```

[Review the lesson](../../index.html#p-graphs/walk-an-adjacency-list)
