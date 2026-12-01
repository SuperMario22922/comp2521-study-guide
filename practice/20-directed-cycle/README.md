# Detect a directed cycle

Return true if any part of the graph contains a directed cycle. Handle graphs with several disconnected parts. A self-loop counts as a cycle.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/directed](../support/directed/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Vertices 0 through 2
Edges 0 → 1, 1 → 2, 2 → 0
```

Expected result

```text
true
```

[Review the lesson](../../index.html#p-graphs/dfs-for-a-path-or-a-cycle)
