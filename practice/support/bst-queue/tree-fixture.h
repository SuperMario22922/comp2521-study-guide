#ifndef TREE_FIXTURE_H
#define TREE_FIXTURE_H

#include <stdlib.h>
#include "bst.h"

// These helpers build and free the test input.
struct node *insertTestKey(struct node *tree, int key) {
    if (tree == NULL) {
        tree = malloc(sizeof(struct node));
        if (tree == NULL) {
            exit(EXIT_FAILURE);
        }
        tree->value = key;
        tree->left = NULL;
        tree->right = NULL;
    } else if (key < tree->value) {
        tree->left = insertTestKey(tree->left, key);
    } else if (key > tree->value) {
        tree->right = insertTestKey(tree->right, key);
    }
    return tree;
}

struct node *buildTestTree(int keys[], int n) {
    struct node *tree = NULL;
    for (int i = 0; i < n; i++) {
        tree = insertTestKey(tree, keys[i]);
    }
    return tree;
}

void freeTestTree(struct node *tree) {
    if (tree != NULL) {
        freeTestTree(tree->left);
        freeTestTree(tree->right);
        free(tree);
    }
}

#endif
