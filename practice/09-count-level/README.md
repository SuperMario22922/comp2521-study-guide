# Count the nodes at one level

Return the number of nodes exactly level edges from the root. The root is at level 0. An empty tree or a level beyond the last node gives 0.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/bst](../support/bst/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Insertion order [7, 4, 12, 3, 11]
Level 0
```

Expected result

```text
1
```

[Review the lesson](../../index.html#p-trees/add-a-depth-or-height-condition)
