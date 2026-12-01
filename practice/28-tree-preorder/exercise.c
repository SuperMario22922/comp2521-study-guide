#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

int collectPreOrderHelper(struct node *tree, int out[], int *counter);

int collectPreOrder(struct node *tree, int out[]) {
    // TODO: Write your code here.

    int counter = 0;

    collectPreOrderHelper(tree, out, &counter);

    return counter;

}

int collectPreOrderHelper(struct node *tree, int out[], int *counter) {
    if (tree == NULL) {
        return 0;
    }

    // printf("%d ", tree->value);
    out[*counter] = tree->value;
    (*counter)++;

    collectPreOrderHelper(tree->left, out, counter);

    collectPreOrderHelper(tree->right, out, counter);

    return 0;

}