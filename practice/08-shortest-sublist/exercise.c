#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"
#include "list.h"

/*
weakness

i mixed up the range im currently checking with the best range ive saved.
when i see start, move the start pointer and restart the count from there.
only compare once i reach end. comparing after the loop can save a range
that never reached end. on a tie, keep the earlier range.

i saved the old end pointer before updating it. when i reach end,
curr is the node i should save as stored_end_node.

my first loop skipped the last node by checking curr->next. use curr != NULL.
when copying the result, include both endpoints. if i never saved a range,
return an empty list before trying to read a node's value.
*/

void appendValue(List list, int value) {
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

List findShortestSublist(List list, int start, int end) {
    // TODO: Write your code here.
    struct node *curr = list->first;
    
    // should be smaller
    struct node *checking_start_node = NULL;
    struct node *checking_end_node = NULL;
    int checking_count = 0;

    struct node *stored_start_node = NULL;
    struct node *stored_end_node = NULL;
    int stored_count = 0;


    while (curr != NULL) {
        

        // reset checking count to 0 if new start found
        if (curr->value == start && checking_start_node != NULL) {
            checking_start_node = curr;
            checking_count = 0;
        }

        // first allocation of checking_start_node
        if (curr->value == start && checking_start_node == NULL) {
            checking_start_node = curr;
        }

        // if reached end
        if (curr->value == end && checking_start_node != NULL) {
            if (stored_start_node == NULL || checking_count < stored_count) {
                stored_count = checking_count;
                stored_start_node = checking_start_node;
                stored_end_node = curr;
            }
        }

        

        checking_count++;

        curr = curr->next;
    }

    if (checking_count < stored_count) {
        stored_count = checking_count;
        stored_start_node = checking_start_node;
        stored_end_node = checking_end_node;
    }

    // now start at stored_start_node and copy up to checking_end_node

    struct list *new_list = ListNew();

    while (stored_start_node != stored_end_node) {
        appendValue(new_list, stored_start_node->value);

        stored_start_node = stored_start_node->next;
    }

    if (stored_start_node != NULL) {
        appendValue(new_list, stored_start_node->value);
    }

    return new_list;
}
