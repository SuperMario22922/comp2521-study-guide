# Recursively delete adjacent duplicates

Exam 2 · Q1

Write `struct node *listDeleteDuplicates(struct node *list)`. Recursively remove and free consecutive duplicates, leaving the first node of each run. Keep the list order and return the head. For example, [4, 4, 3, 4] becomes [4, 3, 4].

Edit [exercise.c](exercise.c). The supplied function signature and types are in [exercise.h](exercise.h).

Run `./autotest` from this folder or `./autotest --sanitize` to check memory use.

**Sample input**

List [4, 4, 3, 4]

**Expected result**

`[4, 3, 4]`
