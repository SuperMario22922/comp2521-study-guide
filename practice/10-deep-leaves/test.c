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
    case 1: { // Skip a shallow leaf
        struct node *tree = buildTestTree((int[]){7, 4, 12, 3}, 4);
        resultInt(leafCount(tree, 2));
        freeTestTree(tree);
        break;
    }
    case 2: { // Root qualifies as leaf
        struct node *tree = buildTestTree((int[]){7}, 1);
        resultInt(leafCount(tree, 0));
        freeTestTree(tree);
        break;
    }
    case 3: { // All leaves qualify
        struct node *tree = buildTestTree((int[]){7, 4, 12, 3}, 4);
        resultInt(leafCount(tree, 0));
        freeTestTree(tree);
        break;
    }
    case 4: { // Empty
        struct node *tree = buildTestTree((int[]){0}, 0);
        resultInt(leafCount(tree, 2));
        freeTestTree(tree);
        break;
    }
    case 5: { // No leaf reaches the depth
        struct node *tree = buildTestTree((int[]){7, 4, 12}, 3);
        resultInt(leafCount(tree, 3));
        freeTestTree(tree);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
