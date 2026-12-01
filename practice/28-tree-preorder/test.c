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
    case 1: { // The right subtree waits
        struct node *tree = buildTestTree((int[]){7, 4, 12, 3, 11, 2}, 6);
        int out[10] = {0};
        int size = collectPreOrder(tree, out);
        resultArray(out, size, 10);
        freeTestTree(tree);
        break;
    }
    case 2: { // Pre-order differs from insertion order
        struct node *tree = buildTestTree((int[]){6, 8, 2, 7, 1, 4}, 6);
        int out[10] = {0};
        int size = collectPreOrder(tree, out);
        resultArray(out, size, 10);
        freeTestTree(tree);
        break;
    }
    case 3: { // One node
        struct node *tree = buildTestTree((int[]){8}, 1);
        int out[10] = {0};
        int size = collectPreOrder(tree, out);
        resultArray(out, size, 10);
        freeTestTree(tree);
        break;
    }
    case 4: { // Empty
        struct node *tree = buildTestTree((int[]){0}, 0);
        int out[10] = {0};
        int size = collectPreOrder(tree, out);
        resultArray(out, size, 10);
        freeTestTree(tree);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
