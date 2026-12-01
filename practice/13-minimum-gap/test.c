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
    case 1: { // Closest pair in left subtree
        struct node *tree = buildTestTree((int[]){7, 4, 12, 3, 5, 11, 20}, 7);
        resultInt(minDiff(tree, 2));
        freeTestTree(tree);
        break;
    }
    case 2: { // Closest pair crosses the root
        struct node *tree = buildTestTree((int[]){10, 5, 15, 2, 9, 11, 17}, 7);
        resultInt(minDiff(tree, 2));
        freeTestTree(tree);
        break;
    }
    case 3: { // Single node at level
        struct node *tree = buildTestTree((int[]){7, 5, 3}, 3);
        resultInt(minDiff(tree, 2));
        freeTestTree(tree);
        break;
    }
    case 4: { // Root level
        struct node *tree = buildTestTree((int[]){7, 5, 9}, 3);
        resultInt(minDiff(tree, 0));
        freeTestTree(tree);
        break;
    }
    case 5: { // Empty
        struct node *tree = buildTestTree((int[]){0}, 0);
        resultInt(minDiff(tree, 1));
        freeTestTree(tree);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
