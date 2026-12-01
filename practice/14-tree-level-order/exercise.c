#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"
#include "Queue.h"

/*
used QueueEnqueue(q, tree->left) and QueueEnqueue(q, tree->right)

instead of

QueueEnqueue(q, removed->left) and QueueEnqueue(q, removed->right)

same for

if (tree->left != NULL) => if (removed->left != NULL)
if (tree->right != NULL) => if (removed->right != NULL)

*/

int collectLevelOrder(struct node *tree, int out[]) {
    // TODO: Write your code here.

    if (tree == NULL) {
        return 0;
    }

    Queue q = QueueNew();
    int counter = 0;
    QueueEnqueue(q, tree);

    while (QueueIsEmpty(q) == false) {
        struct node *removed = QueueDequeue(q);
        out[counter] = removed->value;
        counter++;

        if (removed->left != NULL) {
            QueueEnqueue(q, removed->left);
        }

        if (removed->right != NULL) {
            QueueEnqueue(q, removed->right);
        }
    }

    return counter;

}
