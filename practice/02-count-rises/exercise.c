#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

int countRises(struct node *list) {
    // TODO: Write your code here.

    if (list == NULL || list->next == NULL) {
        return 0;
    }

    struct node *curr = list;
    int count = 0;

    while (curr->next != NULL) {
        if (curr->value < curr->next->value) {
            count++;
        }

        curr = curr->next;
    }

    return count;
}
