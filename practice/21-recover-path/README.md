# Recover a route from predecessors

Fill path in forward order from start to target and return its number of vertices. A predecessor of −1 means no parent. Return 0 if target cannot be reached. For start equal to target, write just start.

Edit `exercise.c`. Read `exercise.h` for the function signature. 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Predecessors [-1, 2, 0]
Start 0, target 1
```

Expected result

```text
[0, 2, 1]
```

[Review the lesson](../../index.html#p-graphs/recover-the-route-from-predecessor-links)
