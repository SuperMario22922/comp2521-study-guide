# Implement Dijkstra’s algorithm

Fill distance and predecessor using the supplied weighted graph. Start at distance 0. Unreachable vertices keep INFINITY and predecessor −1. The source also has predecessor −1. All present edges have positive weights. Either scan for the next vertex or use any suitable priority structure allowed by the starter.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/weighted](../support/weighted/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Vertices 0 through 3
Edges 0–1 (7), 0–2 (2), 2–1 (3)
Start 0
```

Expected result

```text
distance [0, 5, 2, inf]; predecessor [-1, 2, 0, -1]
```

[Review the lesson](../../index.html#p-weighted/dijkstra-for-shortest-paths)
