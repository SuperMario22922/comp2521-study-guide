#ifndef TEST_OUTPUT_H
#define TEST_OUTPUT_H

#include <stdbool.h>
#include <stdio.h>

void printIntArray(int values[], int n) {
    putchar('[');
    for (int i = 0; i < n; i++) {
        printf("%s%d", i == 0 ? "" : ", ", values[i]);
    }
    putchar(']');
}

void resultInt(int value) {
    printf("@@RESULT@@%d\n", value);
}

void resultBool(bool value) {
    printf("@@RESULT@@%s\n", value ? "true" : "false");
}

void resultText(char *text) {
    printf("@@RESULT@@%s\n", text);
}

void resultArray(int values[], int n, int capacity) {
    if (n < 0 || n > capacity) {
        printf("@@RESULT@@invalid result length %d\n", n);
        return;
    }
    fputs("@@RESULT@@", stdout);
    printIntArray(values, n);
    putchar('\n');
}

#endif
