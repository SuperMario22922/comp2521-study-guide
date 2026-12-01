# Check whether two BSTs match

Return 1 if both trees have the same shape and the same key at every matching node, and 0 otherwise. Two empty trees match.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/bst](../support/bst/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
First insertion order [7, 4, 9]
Second insertion order [7, 9, 4]
```

Expected result

```text
1
```

[Review the lesson](../../index.html#p-trees/compare-two-trees-or-collect-selected-keys)
