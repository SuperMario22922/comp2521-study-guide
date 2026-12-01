#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Reverse the parent chain
        int path[3] = {0};
        int n = buildPath((int[]){-1, 2, 0}, 0, 1, path);
        resultArray(path, n, 3);
        break;
    }
    case 2: { // Unreachable target
        int path[3] = {0};
        int n = buildPath((int[]){-1, 0, -1}, 0, 2, path);
        resultArray(path, n, 3);
        break;
    }
    case 3: { // Start equals destination
        int path[3] = {0};
        int n = buildPath((int[]){-1, 0, -1}, 0, 0, path);
        resultArray(path, n, 3);
        break;
    }
    case 4: { // Source is not zero
        int path[4] = {0};
        int n = buildPath((int[]){2, 0, -1, 1}, 2, 3, path);
        resultArray(path, n, 4);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
