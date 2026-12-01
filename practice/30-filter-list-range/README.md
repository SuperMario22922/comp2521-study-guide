# Filter a linked list by range

Given a linked list and two integers lo and hi, return a new list with every value from lo to hi inclusive. Preserve the input order and keep duplicates. Leave the input list unchanged and use fresh nodes. Return a new empty list if no values match. Do not use loops or goto in your implementation or in any helpers you write.

Implement `filterRange` in `exercise.c`. The supplied `list.h` gives you
`ListNew()`, `newNode(value)`, and the list's `first` and `last` pointers.
The input is a valid list and may be empty. If `lo > hi`, the range is empty.

## Example

| Input list | lo | hi | Expected result |
| --- | --- | --- | --- |
| [7, 3, 9, 5, 1, 3, 6] | 3 | 7 | [7, 3, 5, 3, 6] |

## Test your code

```sh
./autotest
./autotest --case 1 --verbose
./autotest --sanitize
```

The autotests check the returned values, the list's pointers, and that the
input stays unchanged and shares no nodes with the result. Check the
no-loops and no-goto rule in your source before you finish.
