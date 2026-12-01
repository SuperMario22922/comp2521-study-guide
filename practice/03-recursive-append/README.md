# Recursively append two lists

Return the first node of the joined list. Reuse the original nodes with recursion. The two inputs are separate. For an empty first list, return the second head directly.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/list](../support/list/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
First list [4, 2]
Second list [7, 9]
```

Expected result

```text
[4, 2, 7, 9]; reused nodes
```

[Review the lesson](../../index.html#p-lists/walk-count-search-or-relink)
