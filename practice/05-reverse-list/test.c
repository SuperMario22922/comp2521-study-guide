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
    case 1: { // Reverse three links
        List input = buildTestList((int[]){4, 2, 7}, 3);
        struct node *oldFirst = input->first;
        input->first = reverseList(input->first);
        input->last = oldFirst;
        resultList(input);
        ListFree(input);
        break;
    }
    case 2: { // Single node
        List input = buildTestList((int[]){4}, 1);
        struct node *oldFirst = input->first;
        input->first = reverseList(input->first);
        input->last = oldFirst;
        resultList(input);
        ListFree(input);
        break;
    }
    case 3: { // Empty
        List input = buildTestList((int[]){0}, 0);
        struct node *oldFirst = input->first;
        input->first = reverseList(input->first);
        input->last = oldFirst;
        resultList(input);
        ListFree(input);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
