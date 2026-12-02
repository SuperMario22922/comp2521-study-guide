#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // One-child nodes on both sides
        struct node a = {3, NULL, NULL};
        struct node b = {4, &a, NULL};
        struct node c = {11, NULL, NULL};
        struct node d = {12, &c, NULL};
        struct node t = {7, &b, &d};
        resultInt(countOneChild(&t));
        break;
    }
    case 2: { // A right-only chain
        struct node d = {4, NULL, NULL};
        struct node c = {3, NULL, &d};
        struct node b = {2, NULL, &c};
        struct node t = {1, NULL, &b};
        resultInt(countOneChild(&t));
        break;
    }
    case 3: { // Every internal node has two children
        struct node left = {3, NULL, NULL};
        struct node right = {8, NULL, NULL};
        struct node t = {5, &left, &right};
        resultInt(countOneChild(&t));
        break;
    }
    case 4: { // A single node
        struct node t = {9, NULL, NULL};
        resultInt(countOneChild(&t));
        break;
    }
    case 5: { // Empty tree
        resultInt(countOneChild(NULL));
        break;
    }
    default:
        return 2;
    }
    return 0;
}
