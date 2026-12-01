# Count unbalanced nodes in one walk

A node is unbalanced if its child heights differ by more than 1. Count all such nodes. Use edge-count height, where an empty subtree has height −1. Try to get the count and heights in one walk.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/bst](../support/bst/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Insertion order [7, 5, 2]
```

Expected result

```text
1
```

[Review the lesson](../../index.html#p-trees/add-a-depth-or-height-condition)
