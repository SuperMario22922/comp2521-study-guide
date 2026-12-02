# Count nodes with exactly one child in a BST

Exam 2 · Q3

Write `int countOneChild(struct node *t)`. Count nodes that have a left child only or a right child only. For example, insert [7, 4, 12, 3, 11] into an empty BST. The answer is 2 because 4 and 12 each have one child.

Edit [exercise.c](exercise.c). The supplied function signature and types are in [exercise.h](exercise.h).

Run `./autotest` from this folder or `./autotest --sanitize` to check memory use.

**Sample input**

BST insertion order [7, 4, 12, 3, 11]

**Expected result**

`2`
