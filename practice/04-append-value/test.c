#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"
#include "list-fixture.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // First node
        List list = buildTestList((int[]){0}, 0);
        appendValue(list, 4);
        resultList(list);
        ListFree(list);
        break;
    }
    case 2: { // After a tail
        List list = buildTestList((int[]){4, 5}, 2);
        appendValue(list, 7);
        resultList(list);
        ListFree(list);
        break;
    }
    case 3: { // Duplicate value
        List list = buildTestList((int[]){5}, 1);
        appendValue(list, 5);
        resultList(list);
        ListFree(list);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
