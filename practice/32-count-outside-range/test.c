#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

static void checkBounds(int lo, int hi) {
    struct node low = {2, NULL, NULL};
    struct node high = {13, NULL, NULL};
    struct node left = {4, &low, NULL};
    struct node right = {10, NULL, &high};
    struct node root = {7, &left, &right};
    resultInt(countOutsideRange(&root, lo, hi));
}

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Count both boundaries
        checkBounds(4, 10);
        break;
    }
    case 2: { // Every value is inside
        checkBounds(1, 14);
        break;
    }
    case 3: { // One value is outside
        checkBounds(-1, 11);
        break;
    }
    case 4: { // Equal bounds
        checkBounds(7, 7);
        break;
    }
    case 5: { // Empty tree
        resultInt(countOutsideRange(NULL, 4, 10));
        break;
    }
    default:
        return 2;
    }
    return 0;
}
