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
    case 1: { // Two rises
        List input = buildTestList((int[]){2, 4, 3, 5, 5}, 5);
        int count = countRises(input->first);
        resultInt(count);
        ListFree(input);
        break;
    }
    case 2: { // Each pair rises
        List input = buildTestList((int[]){0, 1, 2, 3}, 4);
        int count = countRises(input->first);
        resultInt(count);
        ListFree(input);
        break;
    }
    case 3: { // Ties and falls
        List input = buildTestList((int[]){3, 3, 2}, 3);
        int count = countRises(input->first);
        resultInt(count);
        ListFree(input);
        break;
    }
    case 4: { // Empty
        List input = buildTestList((int[]){0}, 0);
        int count = countRises(input->first);
        resultInt(count);
        ListFree(input);
        break;
    }
    case 5: { // One node
        List input = buildTestList((int[]){4}, 1);
        int count = countRises(input->first);
        resultInt(count);
        ListFree(input);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
