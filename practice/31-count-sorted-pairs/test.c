#include <stdlib.h>

#include "exercise.h"
#include "list-fixture.h"

static void checkList(int values[], int n) {
    List list = buildTestList(values, n);
    int count = countSortedPairs(list->first);
    if (listMatches(list, values, n)) {
        resultInt(count);
    } else {
        resultText("input list changed");
    }
    ListFree(list);
}

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Equal and increasing pairs
        checkList((int[]){4, 4, 3, 5}, 4);
        break;
    }
    case 2: { // Every pair descends
        checkList((int[]){5, 3, 0, -2}, 4);
        break;
    }
    case 3: { // All pairs qualify
        checkList((int[]){-3, -3, 0, 9}, 4);
        break;
    }
    case 4: { // Single node
        checkList((int[]){9}, 1);
        break;
    }
    case 5: { // Empty list
        checkList(NULL, 0);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
