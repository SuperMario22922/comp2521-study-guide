# Implement BFS with the supplied queue

Fill distance[v] with the fewest edges from start to v in a directed graph. Use −1 for unreachable vertices and 0 for the start. Graph.h exposes the outgoing lists. Queue.h already gives you enqueue and dequeue.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/adj-list](../support/adj-list/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Vertices 0 through 4
Edges 0 → 1, 0 → 2, 1 → 3
Start 0
```

Expected result

```text
[0, 1, 1, 2, -1]
```

[Review the lesson](../../index.html#p-graphs/bfs-with-the-course-queue)
