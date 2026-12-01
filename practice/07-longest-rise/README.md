# Find the first longest rising run

Return the original node where the longest strictly rising run begins. Keep the earlier run on a tie. A single node is a valid run. An empty list returns NULL.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/list](../support/list/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
List [2, 3, 0, 1, 2, 4]
```

Expected result

```text
index 2, value 0
```

[Review the lesson](../../index.html#p-lists/current-candidate-and-best-answer)
