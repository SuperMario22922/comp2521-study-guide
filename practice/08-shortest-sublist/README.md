# Find and copy the shortest sublist

Find the shortest consecutive range that starts with start and ends with end. Keep the earlier range on a tie. Return a new list, including both endpoints. Return a new empty list if there is no match.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/list](../support/list/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
List [7, 4, 3, 7, 4, 7]
Start 4, end 7
```

Expected result

```text
[4, 7]
```

[Review the lesson](../../index.html#p-lists/current-candidate-and-best-answer)
