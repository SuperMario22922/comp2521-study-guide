# Count frequencies using the supplied map

Use the supplied HashTable ADT. Return a new table mapping each input value to its number of occurrences. The input integers for this drill are nonnegative. The caller will free the table.

Edit `exercise.c`. Read `exercise.h` for the function signature. The supplied types and functions are in [support/hash](../support/hash/). 

```sh
./autotest
./autotest --case 1 --verbose
```

Example input

```text
Values [3, 5, 3, 3]
Look up keys [3, 5, 8]
```

Expected result

```text
size 2; counts [3, 1, 0]
```

[Review the lesson](../../index.html#p-hash/count-or-remember-values)
