#include <stdlib.h>

#include "exercise.h"
#include "test-output.h"

static void checkQueue(int values[], int n) {
    Queue queue = QueueNew();
    for (int i = 0; i < n; i++) {
        QueueEnqueue(queue, values[i]);
    }
    resultBool(QueueIsPalindromic(queue));
    QueueFree(queue);
}

int main(int argc, char *argv[]) {
    if (argc != 2) {
        return 2;
    }

    switch (atoi(argv[1])) {
    case 1: { // An odd-length palindrome
        checkQueue((int[]){1, 2, 1}, 3);
        break;
    }
    case 2: { // An even-length palindrome
        checkQueue((int[]){4, -1, -1, 4}, 4);
        break;
    }
    case 3: { // Matching ends but different middle
        checkQueue((int[]){4, 2, 3, 4}, 4);
        break;
    }
    case 4: { // Different ends
        checkQueue((int[]){1, 2}, 2);
        break;
    }
    case 5: { // Single item
        checkQueue((int[]){7}, 1);
        break;
    }
    case 6: { // Empty queue
        checkQueue(NULL, 0);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
