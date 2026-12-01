# Count all nodes and count just the leaves

Write two recursive functions. Count every node in countNodes. Count only nodes with two missing children in countLeaves. An empty subtree contributes zero to both.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/bst](../support/bst/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Insertion order [7, 4, 12, 3, 11]
```

Expected result

```text
nodes 5; leaves 2
```

[Review the lesson](../../index.html#p-trees/counting-all-nodes-or-only-leaves)
