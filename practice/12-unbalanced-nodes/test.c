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
    case 1: { // One unbalanced node
        struct node *tree = buildTestTree((int[]){7, 5, 2}, 3);
        resultInt(countUnbalanced(tree));
        freeTestTree(tree);
        break;
    }
    case 2: { // Several unbalanced nodes
        struct node *tree = buildTestTree((int[]){1, 2, 3, 4, 5}, 5);
        resultInt(countUnbalanced(tree));
        freeTestTree(tree);
        break;
    }
    case 3: { // Subtree below the root
        struct node *tree = buildTestTree((int[]){10, 5, 15, 4, 16, 3, 17}, 7);
        resultInt(countUnbalanced(tree));
        freeTestTree(tree);
        break;
    }
    case 4: { // Balanced
        struct node *tree = buildTestTree((int[]){7, 4, 12, 3, 11}, 5);
        resultInt(countUnbalanced(tree));
        freeTestTree(tree);
        break;
    }
    case 5: { // Empty
        struct node *tree = buildTestTree((int[]){0}, 0);
        resultInt(countUnbalanced(tree));
        freeTestTree(tree);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
