#include <stdio.h>
#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Repeated values
        int keys[] = {3, 5, 8};
        HashTable table = countFrequencies((int[]){3, 5, 3, 3}, 4);
        int out[3];
        for (int i = 0; i < 3; i++) {
            out[i] = HashTableGetOrDefault(table, keys[i], 0);
        }
        printf("@@RESULT@@size %d; counts ", HashTableSize(table));
        printIntArray(out, 3);
        putchar('\n');
        HashTableFree(table);
        break;
    }
    case 2: { // Zero and colliding keys
        int keys[] = {0, 10, 20, 30};
        HashTable table = countFrequencies((int[]){0, 10, 20, 10}, 4);
        int out[4];
        for (int i = 0; i < 4; i++) {
            out[i] = HashTableGetOrDefault(table, keys[i], 0);
        }
        printf("@@RESULT@@size %d; counts ", HashTableSize(table));
        printIntArray(out, 4);
        putchar('\n');
        HashTableFree(table);
        break;
    }
    case 3: { // Empty input
        int keys[] = {0, 1};
        HashTable table = countFrequencies((int[]){0}, 0);
        int out[2];
        for (int i = 0; i < 2; i++) {
            out[i] = HashTableGetOrDefault(table, keys[i], 0);
        }
        printf("@@RESULT@@size %d; counts ", HashTableSize(table));
        printIntArray(out, 2);
        putchar('\n');
        HashTableFree(table);
        break;
    }
    case 4: { // Enough keys to grow the table
        int keys[] = {4, 8, 9, 10};
        HashTable table = countFrequencies((int[]){1, 2, 3, 4, 5, 6, 7, 8, 9, 8}, 10);
        int out[4];
        for (int i = 0; i < 4; i++) {
            out[i] = HashTableGetOrDefault(table, keys[i], 0);
        }
        printf("@@RESULT@@size %d; counts ", HashTableSize(table));
        printIntArray(out, 4);
        putchar('\n');
        HashTableFree(table);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
