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
    case 1: { // Interleaved, with a tie
        List left = buildTestList((int[]){1, 4}, 2);
        List right = buildTestList((int[]){2, 4, 8}, 3);
        List result = mergeOrdered(left, right);
        bool shared = result != NULL && (sharesNodes(result, left) || sharesNodes(result, right));
        if (shared) {
            resultText("output reuses input nodes");
        } else if (!listMatches(left, (int[]){1, 4}, 2) ||
                   !listMatches(right, (int[]){2, 4, 8}, 3)) {
            resultText("an input list changed");
        } else {
            resultList(result);
        }
        if (result != NULL && !shared) {
            ListFree(result);
        }
        ListFree(left);
        ListFree(right);
        break;
    }
    case 2: { // Left exhausted
        List left = buildTestList((int[]){0}, 0);
        List right = buildTestList((int[]){1, 3}, 2);
        List result = mergeOrdered(left, right);
        bool shared = result != NULL && (sharesNodes(result, left) || sharesNodes(result, right));
        if (shared) {
            resultText("output reuses input nodes");
        } else if (!listMatches(left, (int[]){0}, 0) ||
                   !listMatches(right, (int[]){1, 3}, 2)) {
            resultText("an input list changed");
        } else {
            resultList(result);
        }
        if (result != NULL && !shared) {
            ListFree(result);
        }
        ListFree(left);
        ListFree(right);
        break;
    }
    case 3: { // Right exhausted
        List left = buildTestList((int[]){-3, 0}, 2);
        List right = buildTestList((int[]){0}, 0);
        List result = mergeOrdered(left, right);
        bool shared = result != NULL && (sharesNodes(result, left) || sharesNodes(result, right));
        if (shared) {
            resultText("output reuses input nodes");
        } else if (!listMatches(left, (int[]){-3, 0}, 2) ||
                   !listMatches(right, (int[]){0}, 0)) {
            resultText("an input list changed");
        } else {
            resultList(result);
        }
        if (result != NULL && !shared) {
            ListFree(result);
        }
        ListFree(left);
        ListFree(right);
        break;
    }
    case 4: { // Both empty
        List left = buildTestList((int[]){0}, 0);
        List right = buildTestList((int[]){0}, 0);
        List result = mergeOrdered(left, right);
        bool shared = result != NULL && (sharesNodes(result, left) || sharesNodes(result, right));
        if (shared) {
            resultText("output reuses input nodes");
        } else if (!listMatches(left, (int[]){0}, 0) ||
                   !listMatches(right, (int[]){0}, 0)) {
            resultText("an input list changed");
        } else {
            resultList(result);
        }
        if (result != NULL && !shared) {
            ListFree(result);
        }
        ListFree(left);
        ListFree(right);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
