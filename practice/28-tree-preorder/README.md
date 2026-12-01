# Collect the keys in pre-order

Write root, left subtree, then right subtree to the supplied array. Return the number of keys written. You can use recursion or the supplied stack of node pointers.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/bst-queue](../support/bst-queue/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Insertion order [7, 4, 12, 3, 11, 2]
```

Expected result

```text
[7, 4, 3, 2, 12, 11]
```

[Review the lesson](../../index.html#p-trees/traverse-the-tree)
