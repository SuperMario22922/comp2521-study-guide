# Find a path with recursive DFS

Return true if following outgoing arrows lets you go from start to target. A vertex can reach itself in zero edges. Handle cycles without revisiting the same vertices.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/adj-list](../support/adj-list/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Vertices 0 through 3
Edges 0 → 1, 1 → 2
Start 0, target 2
```

Expected result

```text
true
```

[Review the lesson](../../index.html#p-graphs/dfs-for-a-path-or-a-cycle)
