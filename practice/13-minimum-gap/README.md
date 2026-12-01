# Find the closest keys at a BST level

At the target level, find the smallest difference between any two keys. The root has level 0. Return 0 if there are fewer than two keys on the level.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/bst](../support/bst/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Insertion order [7, 4, 12, 3, 5, 11, 20]
Level 2
```

Expected result

```text
2
```

[Review the lesson](../../index.html#p-trees/compare-two-trees-or-collect-selected-keys)
