#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"
#include "list-fixture.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Longest reaches the tail
        List list = buildTestList((int[]){2, 3, 0, 1, 2, 4}, 6);
        struct node *answer = longestRise(list->first);
        int index = 0;
        struct node *curr = list->first;
        while (curr != NULL && curr != answer) {
            index++;
            curr = curr->next;
        }
        if (answer == NULL) {
            resultText("NULL");
        } else if (curr == NULL) {
            resultText("pointer is outside the input list");
        } else {
            printf("@@RESULT@@index %d, value %d\n", index, curr->value);
        }
        ListFree(list);
        break;
    }
    case 2: { // First tie
        List list = buildTestList((int[]){4, 5, 1, 2}, 4);
        struct node *answer = longestRise(list->first);
        int index = 0;
        struct node *curr = list->first;
        while (curr != NULL && curr != answer) {
            index++;
            curr = curr->next;
        }
        if (answer == NULL) {
            resultText("NULL");
        } else if (curr == NULL) {
            resultText("pointer is outside the input list");
        } else {
            printf("@@RESULT@@index %d, value %d\n", index, curr->value);
        }
        ListFree(list);
        break;
    }
    case 3: { // Equal neighbours
        List list = buildTestList((int[]){3, 3, 4}, 3);
        struct node *answer = longestRise(list->first);
        int index = 0;
        struct node *curr = list->first;
        while (curr != NULL && curr != answer) {
            index++;
            curr = curr->next;
        }
        if (answer == NULL) {
            resultText("NULL");
        } else if (curr == NULL) {
            resultText("pointer is outside the input list");
        } else {
            printf("@@RESULT@@index %d, value %d\n", index, curr->value);
        }
        ListFree(list);
        break;
    }
    case 4: { // One node
        List list = buildTestList((int[]){9}, 1);
        struct node *answer = longestRise(list->first);
        int index = 0;
        struct node *curr = list->first;
        while (curr != NULL && curr != answer) {
            index++;
            curr = curr->next;
        }
        if (answer == NULL) {
            resultText("NULL");
        } else if (curr == NULL) {
            resultText("pointer is outside the input list");
        } else {
            printf("@@RESULT@@index %d, value %d\n", index, curr->value);
        }
        ListFree(list);
        break;
    }
    case 5: { // Empty
        List list = buildTestList((int[]){0}, 0);
        struct node *answer = longestRise(list->first);
        int index = 0;
        struct node *curr = list->first;
        while (curr != NULL && curr != answer) {
            index++;
            curr = curr->next;
        }
        if (answer == NULL) {
            resultText("NULL");
        } else if (curr == NULL) {
            resultText("pointer is outside the input list");
        } else {
            printf("@@RESULT@@index %d, value %d\n", index, curr->value);
        }
        ListFree(list);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
