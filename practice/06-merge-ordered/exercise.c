#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"
#include "list.h"

/*
weakness:
in void appendNode(struct list *list, int value)
in the if condition i used `if (list == NULL)` instead of `if (list->first == NULL)`

*/

void appendNode(struct list *list, int value);

struct list *mergeOrdered(struct list *list1, struct list *list2) {
    // TODO: Write your code here.

    struct list *new_list = ListNew();

    struct node *curr1 = list1->first;
    struct node *curr2 = list2->first;

    while (curr1 != NULL && curr2 != NULL) {
        if (curr1 == NULL || curr2 == NULL) {
            break;
        }

        if (curr1->value >= curr2->value) {
            // add curr 2
            appendNode(new_list, curr2->value);
            curr2 = curr2->next;
        } else {
            // add curr 1
            appendNode(new_list, curr1->value);
            curr1 = curr1->next;
        }
    }

    while (curr1 != NULL) {
        appendNode(new_list, curr1->value);
        curr1 = curr1->next;
    }

    while (curr2 != NULL) {
        appendNode(new_list, curr2->value);
        curr2 = curr2->next;
    }


    return new_list;
}

void appendNode(struct list *list, int value) {
    struct node *add = newNode(value);

    if (list->first == NULL) {
        list->first = add;
        list->last = add;
    } else {
        list->last->next = add;
        list->last = add;
    }

    return;
}