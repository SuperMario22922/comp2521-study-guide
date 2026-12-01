#include "exercise.h"
#include "list.h"

void filterRangeHelper(struct node *list, int lo, int hi, struct list *new);
void appendNode(struct list *list, int value);

List filterRange(List list, int lo, int hi) {
    // TODO: Return a new list with the values in [lo, hi], in order.
    // Do not use loops or goto.

    List new = ListNew();

    filterRangeHelper(list->first, lo, hi, new);

    return new;
}

void filterRangeHelper(struct node *list, int lo, int hi, struct list *new) {
    if (list == NULL) {
        return;
    }

    if (list->value >= lo && list->value <= hi) {
        appendNode(new, list->value);
    }

    filterRangeHelper(list->next, lo, hi, new);
}

void appendNode(struct list *list, int value) {
    struct node *new = newNode(value);

    if (list->first == NULL) {
        list->first = new;
        list->last = new;
    } else {
        list->last->next = new;
        list->last = new;
    }

    return;
}