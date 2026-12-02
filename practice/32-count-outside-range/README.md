# Count nodes outside a range in a BST

Exam 1 · Q2

Write `int countOutsideRange(struct node *t, int lo, int hi)`. Count nodes with `value <= lo` or `value >= hi`. Count a node once even if it satisfies both conditions. For example, for a BST containing [2, 4, 7, 10, 13] with `lo = 4` and `hi = 10`, return 4.

Edit [exercise.c](exercise.c). The supplied function signature and types are in [exercise.h](exercise.h).

Run `./autotest` from this folder or `./autotest --sanitize` to check memory use.

**Sample input**

BST values [2, 4, 7, 10, 13]; lo 4, hi 10

**Expected result**

`4`
