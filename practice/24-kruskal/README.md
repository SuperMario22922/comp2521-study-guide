# Build a minimum spanning tree with Kruskal

Consider edges in order of increasing weight. Use the supplied priority queue to get that order, and check for a path before accepting each edge. Return a new graph with the same vertices and a minimum-weight spanning tree. Return NULL if the input is disconnected. Leave the input graph alone.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/weighted](../support/weighted/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Vertices 0 through 2
Edges 0–1 (7), 0–2 (2), 1–2 (3)
```

Expected result

```text
edges 2; weight 5; connected yes
```

[Review the lesson](../../index.html#p-weighted/kruskal-to-join-separate-parts)
