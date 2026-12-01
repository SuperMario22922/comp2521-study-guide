#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

// List [2, 3, 0, 1, 2, 4]


struct node *longestRise(struct node *list) {
    // TODO: Write your code here.

    if (list == NULL) {
        return NULL;
    }

    if (list->next == NULL) {
        return list;
    }

    struct node *stored_node = NULL;
    int stored_count = 0;

    struct node *checking_node = NULL;
    int checking_count = 0;


    struct node *curr = list;

    while (curr->next != NULL) {
        if (checking_count > stored_count) {
            stored_count = checking_count;
            stored_node = checking_node;
        }

        if (curr->value < curr->next->value) {
            if (checking_node == NULL) {
                checking_node = curr;
            }

            checking_count++;
        } else {
            checking_count = 0;
            checking_node = NULL;
        }

        curr = curr->next;
    }


    if (checking_count > stored_count) {
        stored_count = checking_count;
        stored_node = checking_node;
    }



    return stored_node;
}
