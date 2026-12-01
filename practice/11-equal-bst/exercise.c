#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

/*
weaknesses:
i couldnt even get started


*/

int equalBST(struct node *tree1, struct node *tree2) {
    // TODO: Write your code here.

    // 1 means same
    // 0 means diff

    if (tree1 == NULL && tree2 == NULL) {
        return 1;
    }

    if (tree1 == NULL || tree2 == NULL) {
        return 0;
    }

    if (tree1->key != tree2->key) {
        return 0;
    }

    return equalBST(tree1->left, tree2->left) && equalBST(tree1->right, tree2->right);

}
