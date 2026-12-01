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
    case 1: { // Root only
        struct node *tree = buildTestTree((int[]){7, 4, 12, 3, 11}, 5);
        resultInt(countAtLevel(tree, 0));
        freeTestTree(tree);
        break;
    }
    case 2: { // Sparse level
        struct node *tree = buildTestTree((int[]){7, 4, 12, 3, 11}, 5);
        resultInt(countAtLevel(tree, 2));
        freeTestTree(tree);
        break;
    }
    case 3: { // Beyond the leaves
        struct node *tree = buildTestTree((int[]){7, 4, 12}, 3);
        resultInt(countAtLevel(tree, 2));
        freeTestTree(tree);
        break;
    }
    case 4: { // Empty
        struct node *tree = buildTestTree((int[]){0}, 0);
        resultInt(countAtLevel(tree, 0));
        freeTestTree(tree);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
