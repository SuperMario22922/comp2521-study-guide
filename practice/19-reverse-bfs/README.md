# Find who can reach a target

Fill distance[v] with the shortest directed distance from v to target, provided it is at most limit. Use −1 for anything beyond the limit or unreachable. The target has distance 0. This starter gives you a matrix and its adjacency check.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/directed](../support/directed/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Vertices 0 through 3
Edges 1 → 0, 0 → 2, 3 → 1
Target 0, limit 1
```

Expected result

```text
[0, 1, -1, -1]
```

[Review the lesson](../../index.html#p-graphs/reachability-with-a-queue-or-recursion)
