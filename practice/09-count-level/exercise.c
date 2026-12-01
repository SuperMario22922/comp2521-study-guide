#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

/*

if (tree == NULL) {
    return 0;
} else {
    return 1;
}

return 0;

thats all i had

*/

int countAtLevel(struct node *tree, int level) {
    // TODO: Write your code here.

    if (tree == NULL) {
        return 0;
    }

    if (level == 0) {
        // made it to desired level
        return 1;
    }

    return countAtLevel(tree->left, level - 1) + countAtLevel(tree->right, level - 1);
}
