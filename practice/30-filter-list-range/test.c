#include <stdlib.h>

#include "exercise.h"
#include "list-fixture.h"

void runCase(int values[], int size, int lo, int hi) {
    List input = buildTestList(values, size);
    List result = filterRange(input, lo, hi);
    bool shared = result != NULL && sharesNodes(result, input);

    if (shared) {
        resultText("result shares input nodes");
    } else if (!listMatches(input, values, size)) {
        resultText("input list changed");
    } else {
        resultList(result);
    }

    if (result != NULL && !shared) {
        ListFree(result);
    }
    ListFree(input);
}

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1:
        runCase((int[]){7, 3, 9, 5, 1, 3, 6}, 7, 3, 7);
        break;
    case 2:
        runCase((int[]){-1, -4, 0, -2}, 4, -4, 0);
        break;
    case 3:
        runCase((int[]){-2, 0, 6}, 3, 1, 5);
        break;
    case 4:
        runCase(NULL, 0, -1, 1);
        break;
    case 5:
        runCase((int[]){5, 4, 5, 6, 5}, 5, 5, 5);
        break;
    case 6:
        runCase((int[]){9, 7, 2}, 3, 1, 3);
        break;
    case 7:
        runCase((int[]){4, 2, 6}, 3, 6, 2);
        break;
    default:
        return 2;
    }
    return 0;
}
