#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

void appendValue(List list, int value) {
    // TODO: Write your code here.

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
