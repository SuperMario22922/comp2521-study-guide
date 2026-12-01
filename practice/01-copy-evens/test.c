#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Mixed values
        int values[] = {4, 5, 0, 7};
        int out[8];
        for (int i = 0; i < 8; i++) {
            out[i] = -99;
        }
        int count = copyEvens(values, 4, out);
        printf("@@RESULT@@count %d, out ", count);
        printIntArray(out, 4);
        putchar('\n');
        break;
    }
    case 2: { // All kept
        int values[] = {-4, 0, 2};
        int out[8];
        for (int i = 0; i < 8; i++) {
            out[i] = -99;
        }
        int count = copyEvens(values, 3, out);
        printf("@@RESULT@@count %d, out ", count);
        printIntArray(out, 3);
        putchar('\n');
        break;
    }
    case 3: { // None kept
        int values[] = {-3, 1, 5};
        int out[8];
        for (int i = 0; i < 8; i++) {
            out[i] = -99;
        }
        int count = copyEvens(values, 3, out);
        printf("@@RESULT@@count %d, out ", count);
        printIntArray(out, 3);
        putchar('\n');
        break;
    }
    case 4: { // Empty
        int values[] = {0};
        int out[8];
        for (int i = 0; i < 8; i++) {
            out[i] = -99;
        }
        int count = copyEvens(values, 0, out);
        printf("@@RESULT@@count %d, out ", count);
        printIntArray(out, 0);
        putchar('\n');
        break;
    }
    default:
        return 2;
    }
    return 0;
}
