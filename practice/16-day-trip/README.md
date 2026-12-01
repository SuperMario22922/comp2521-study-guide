# Find every permitted day-trip destination

A destination is allowed if you can get there on one standard road, one fast road, or two fast roads. Write each distinct destination in increasing vertex order, skip the start, and return how many entries you wrote.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/roads](../support/roads/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Vertices 0 through 4
Edges 0–1 (STD), 0–2 (FAST), 2–3 (FAST)
Start 0
```

Expected result

```text
[1, 2, 3]
```

[Review the lesson](../../index.html#p-graphs/read-a-matrix-and-fill-the-answer-array)
