#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

int leafCount(BSTree tree, int pathLength) {
    // TODO: Write your code here.
    if (tree == NULL) {
        return 0;
    }

    if (tree->left == NULL && tree->right == NULL && pathLength <= 0) {
        return 1;
    }

    return leafCount(tree->left, pathLength - 1) + leafCount(tree->right, pathLength - 1);
}
