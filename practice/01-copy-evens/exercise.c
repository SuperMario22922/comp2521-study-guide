#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

int copyEvens(int values[], int n, int out[]) {
    // TODO: Write your code here.

    int counter = 0;

    for (int i = 0; i < n; i++) {
        if (values[i] % 2 == 0) {
            out[counter] = values[i];
            counter++;
        }
    }

    return counter;
}
