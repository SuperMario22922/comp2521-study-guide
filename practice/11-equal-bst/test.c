#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"
#include "tree-fixture.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Same keys and shape
        struct node *first = buildTestTree((int[]){7, 4, 9}, 3);
        struct node *second = buildTestTree((int[]){7, 9, 4}, 3);
        int same = equalBST(first, second);
        resultInt(same);
        freeTestTree(first);
        freeTestTree(second);
        break;
    }
    case 2: { // Different shape
        struct node *first = buildTestTree((int[]){1, 2, 3}, 3);
        struct node *second = buildTestTree((int[]){2, 1, 3}, 3);
        int same = equalBST(first, second);
        resultInt(same);
        freeTestTree(first);
        freeTestTree(second);
        break;
    }
    case 3: { // Different key
        struct node *first = buildTestTree((int[]){7, 4, 9}, 3);
        struct node *second = buildTestTree((int[]){7, 4, 8}, 3);
        int same = equalBST(first, second);
        resultInt(same);
        freeTestTree(first);
        freeTestTree(second);
        break;
    }
    case 4: { // Both empty
        struct node *first = buildTestTree((int[]){0}, 0);
        struct node *second = buildTestTree((int[]){0}, 0);
        int same = equalBST(first, second);
        resultInt(same);
        freeTestTree(first);
        freeTestTree(second);
        break;
    }
    case 5: { // Only one empty
        struct node *first = buildTestTree((int[]){9}, 1);
        struct node *second = buildTestTree((int[]){0}, 0);
        int same = equalBST(first, second);
        resultInt(same);
        freeTestTree(first);
        freeTestTree(second);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
