#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"
#include "Queue.h"

/*
weaknesses:
didnt get this: int next = curr->v;

and therefore didnt get the rest of 
if (distance[next] == -1) {
    distance[next] = distance[removed] + 1;
    QueueEnqueue(q, next);
}

and therefore couldnt figure out how to add the distances

*/

void bfsDistances(Graph g, int start, int distance[]) {
    // TODO: Write your code here.

    Queue q = QueueNew();
    QueueEnqueue(q, start);

    for (int i = 0; i < g->nV; i++) {
        distance[i] = -1;
    }

    distance[start] = 0;

    while (QueueIsEmpty(q) == false) {
        int removed = QueueDequeue(q);

        struct adjNode *curr = g->edges[removed];


        while (curr != NULL) {
            int next = curr->v;

            if (distance[next] == -1) {
                distance[next] = distance[removed] + 1;
                QueueEnqueue(q, next);
            }

            curr = curr->next;
        }
    }

    return;

}
