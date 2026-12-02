#include <stdlib.h>
#include <stdint.h>

#include "exercise.h"
#include "list-fixture.h"

static void checkList(int values[], int n) {
    List list = buildTestList(values, n);
    uintptr_t *kept = n == 0 ? NULL : malloc(n * sizeof(*kept));
    int expectedCount = 0;
    struct node *curr = list->first;
    for (int i = 0; i < n; i++) {
        if (i == 0 || values[i] != values[i - 1]) {
            kept[expectedCount++] = (uintptr_t)curr;
        }
        curr = curr->next;
    }

    list->first = listDeleteDuplicates(list->first);
    bool correctNodes = true;
    int i = 0;
    curr = list->first;
    while (curr != NULL && i < expectedCount) {
        if ((uintptr_t)curr != kept[i]) {
            correctNodes = false;
        }
        curr = curr->next;
        i++;
    }

    if (!correctNodes || curr != NULL || i != expectedCount) {
        resultText("expected the original first node of each run");
    } else {
        fputs("@@RESULT@@", stdout);
        printNodes(list->first);
        putchar('\n');
    }

    free(kept);
    ListFree(list);
}

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // Only adjacent duplicates are removed
        checkList((int[]){4, 4, 3, 4}, 4);
        break;
    }
    case 2: { // Runs of different lengths
        checkList((int[]){1, 1, 1, 2, 3, 3}, 6);
        break;
    }
    case 3: { // Every node has the same value
        checkList((int[]){-4, -4, -4, -4}, 4);
        break;
    }
    case 4: { // Non-adjacent repeats remain
        checkList((int[]){1, 2, 1, 2}, 4);
        break;
    }
    case 5: { // Single node
        checkList((int[]){3}, 1);
        break;
    }
    case 6: { // Empty list
        checkList(NULL, 0);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
