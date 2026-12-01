#ifndef LIST_FIXTURE_H
#define LIST_FIXTURE_H

#include "list.h"
#include "test-output.h"

List buildTestList(int values[], int n) {
    List list = ListNew();
    for (int i = 0; i < n; i++) {
        struct node *node = newNode(values[i]);
        if (list->last == NULL) {
            list->first = node;
        } else {
            list->last->next = node;
        }
        list->last = node;
    }
    return list;
}

void printNodes(struct node *node) {
    putchar('[');
    bool first = true;
    while (node != NULL) {
        printf("%s%d", first ? "" : ", ", node->value);
        first = false;
        node = node->next;
    }
    putchar(']');
}

void resultList(List list) {
    if (list == NULL) {
        resultText("NULL");
        return;
    }
    struct node *end = NULL;
    struct node *curr = list->first;
    while (curr != NULL) {
        end = curr;
        curr = curr->next;
    }
    if (end != list->last) {
        resultText("incorrect last pointer");
        return;
    }
    fputs("@@RESULT@@", stdout);
    printNodes(list->first);
    putchar('\n');
}

bool listMatches(List list, int values[], int n) {
    int i = 0;
    struct node *prev = NULL;
    struct node *curr = list->first;
    while (curr != NULL && i < n) {
        if (curr->value != values[i]) {
            return false;
        }
        prev = curr;
        curr = curr->next;
        i++;
    }
    return i == n && curr == NULL && prev == list->last;
}

bool sharesNodes(List result, List input) {
    if (result == input) {
        return true;
    }
    struct node *a = result->first;
    while (a != NULL) {
        struct node *b = input->first;
        while (b != NULL) {
            if (a == b) {
                return true;
            }
            b = b->next;
        }
        a = a->next;
    }
    return false;
}

#endif
