# Count leaves at or beyond a depth

A leaf qualifies when it is at least pathLength edges from the root. Count the qualifying leaves. The root has depth 0 and an empty tree has no leaves.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/bst](../support/bst/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Insertion order [7, 4, 12, 3]
Minimum depth 2
```

Expected result

```text
1
```

[Review the lesson](../../index.html#p-trees/add-a-depth-or-height-condition)
