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
    case 1: { // Two leaves
        struct node *tree = buildTestTree((int[]){7, 4, 12, 3, 11}, 5);
        int nodes = countNodes(tree);
        int leaves = countLeaves(tree);
        printf("@@RESULT@@nodes %d; leaves %d\n", nodes, leaves);
        freeTestTree(tree);
        break;
    }
    case 2: { // The root is a leaf
        struct node *tree = buildTestTree((int[]){7}, 1);
        int nodes = countNodes(tree);
        int leaves = countLeaves(tree);
        printf("@@RESULT@@nodes %d; leaves %d\n", nodes, leaves);
        freeTestTree(tree);
        break;
    }
    case 3: { // Only one leaf on a chain
        struct node *tree = buildTestTree((int[]){4, 6, 8, 10}, 4);
        int nodes = countNodes(tree);
        int leaves = countLeaves(tree);
        printf("@@RESULT@@nodes %d; leaves %d\n", nodes, leaves);
        freeTestTree(tree);
        break;
    }
    case 4: { // Empty
        struct node *tree = buildTestTree((int[]){0}, 0);
        int nodes = countNodes(tree);
        int leaves = countLeaves(tree);
        printf("@@RESULT@@nodes %d; leaves %d\n", nodes, leaves);
        freeTestTree(tree);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
