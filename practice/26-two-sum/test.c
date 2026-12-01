#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Two equal values at different positions
        resultBool(twoSum((int[]){12, 6, 3, 3, 7, 8}, 6, 6));
        break;
    }
    case 2: { // One item cannot be reused
        resultBool(twoSum((int[]){3}, 1, 6));
        break;
    }
    case 3: { // Both values are zero
        resultBool(twoSum((int[]){0, 0}, 2, 0));
        break;
    }
    case 4: { // No pair exists
        resultBool(twoSum((int[]){2, 4, 8}, 3, 7));
        break;
    }
    case 5: { // Empty input
        resultBool(twoSum((int[]){0}, 0, 0));
        break;
    }
    case 6: { // A negative target
        resultBool(twoSum((int[]){0, 1, 2}, 3, -1));
        break;
    }
    default:
        return 2;
    }
    return 0;
}
