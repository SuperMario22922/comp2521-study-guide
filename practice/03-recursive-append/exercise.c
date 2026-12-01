#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

/*
weakness:
list1->next = append(list1->next, list2);

    return list1;

i didnt use recursion. once i realised i didnt put list1->next = the append i just used `append(list1->next, list2);` directly

*/

struct node *append(struct node *list1, struct node *list2) {
    // TODO: Write your code here.

    if (list1 == NULL) {
        return list2;
    }

    list1->next = append(list1->next, list2);

    return list1;

    // struct node *curr = list1;

    // while (curr->next != NULL) {
    //     curr = curr->next;
    // }

    // curr->next = list2;

    // return list1;
}
