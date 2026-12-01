#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

// 2 -> 4 -> 9 -> 1

struct node *reverseList(struct node *list) {
    // TODO: Write your code here.

    if (list == NULL) {
        return NULL;
    }

    struct node *prev = NULL;
    struct node *curr = list;

    while (curr != NULL) {
        struct node *next = curr->next;
        curr->next = prev;
        prev = curr;

        curr = next;
    }

    return prev;
}
