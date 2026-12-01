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
    case 1: { // Shorter range at the end
        List input = buildTestList((int[]){7, 4, 3, 7, 4, 7}, 6);
        List result = findShortestSublist(input, 4, 7);
        bool shared = result != NULL && sharesNodes(result, input);
        if (shared) {
            resultText("result shares input nodes");
        } else if (!listMatches(input, (int[]){7, 4, 3, 7, 4, 7}, 6)) {
            resultText("input list changed");
        } else {
            resultList(result);
        }
        if (result != NULL && !shared) {
            ListFree(result);
        }
        ListFree(input);
        break;
    }
    case 2: { // Tie with different middles
        List input = buildTestList((int[]){4, 2, 7, 4, 9, 7}, 6);
        List result = findShortestSublist(input, 4, 7);
        bool shared = result != NULL && sharesNodes(result, input);
        if (shared) {
            resultText("result shares input nodes");
        } else if (!listMatches(input, (int[]){4, 2, 7, 4, 9, 7}, 6)) {
            resultText("input list changed");
        } else {
            resultList(result);
        }
        if (result != NULL && !shared) {
            ListFree(result);
        }
        ListFree(input);
        break;
    }
    case 3: { // Start equals end
        List input = buildTestList((int[]){4, 7, 4}, 3);
        List result = findShortestSublist(input, 7, 7);
        bool shared = result != NULL && sharesNodes(result, input);
        if (shared) {
            resultText("result shares input nodes");
        } else if (!listMatches(input, (int[]){4, 7, 4}, 3)) {
            resultText("input list changed");
        } else {
            resultList(result);
        }
        if (result != NULL && !shared) {
            ListFree(result);
        }
        ListFree(input);
        break;
    }
    case 4: { // End is too early
        List input = buildTestList((int[]){7, 1, 4}, 3);
        List result = findShortestSublist(input, 4, 7);
        bool shared = result != NULL && sharesNodes(result, input);
        if (shared) {
            resultText("result shares input nodes");
        } else if (!listMatches(input, (int[]){7, 1, 4}, 3)) {
            resultText("input list changed");
        } else {
            resultList(result);
        }
        if (result != NULL && !shared) {
            ListFree(result);
        }
        ListFree(input);
        break;
    }
    case 5: { // Empty
        List input = buildTestList((int[]){0}, 0);
        List result = findShortestSublist(input, 4, 7);
        bool shared = result != NULL && sharesNodes(result, input);
        if (shared) {
            resultText("result shares input nodes");
        } else if (!listMatches(input, (int[]){0}, 0)) {
            resultText("input list changed");
        } else {
            resultList(result);
        }
        if (result != NULL && !shared) {
            ListFree(result);
        }
        ListFree(input);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
