#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

int countNodes(struct node *tree) {
    // TODO: Write your code here.

    if (tree == NULL) {
        return 0;
    }

    return 1 + countNodes(tree->left) + countNodes(tree->right);
}

int countLeaves(struct node *tree) {
    // TODO: Write your code here.

    if (tree == NULL) {
        return 0;
    }

    if (tree->left == NULL && tree->right == NULL) {
        return 1;
    }

    return countLeaves(tree->left) + countLeaves(tree->right);
}
