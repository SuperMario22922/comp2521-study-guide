#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

/*
weakness

i mixed up what the two functions return. the helper returns the height.
countUnbalanced starts count at 0, calls the helper with &count, then
returns count. passing count as a plain int gave each call its own copy.

i counted gaps of 0 or 1, which are balanced. only use (*count)++ when
the gap is bigger than 1. save both child heights so i check each side once.

i returned 0 for every node. 0 is the height of a leaf. for a node with
children, return 1 plus the bigger child height so its parent gets the
right height.
*/

int countUnbalancedHelper(struct node *tree, int *count);

int countUnbalanced(struct node *tree) {
    // TODO: Write your code here.
    int count = 0;

    countUnbalancedHelper(tree, &count);
    
    return count;

}

int countUnbalancedHelper(struct node *tree, int *count) {

    if (tree == NULL) {
        return -1;
    }

    if (tree->left == NULL && tree->right == NULL) {
        return 0;
    }

    int left_height = countUnbalancedHelper(tree->left, count);
    int right_height = countUnbalancedHelper(tree->right, count);

    if (abs(left_height - right_height) > 1) {
        (*count)++;
    }

    if (left_height > right_height) {
        return left_height + 1;
    }

    return right_height + 1;


}