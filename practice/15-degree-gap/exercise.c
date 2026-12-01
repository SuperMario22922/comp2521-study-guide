#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

int maxDegreeDiff(Graph g) {
    // TODO: Write your code here.

    int *max_diffs = malloc(sizeof(int) * g->nV);

    for (int source = 0; source < g->nV; source++) {
        // count outgoing
        int out_degree = 0;

        struct adjNode *curr = g->edges[source];
        while (curr != NULL) {
            out_degree++;
            curr = curr->next;
        }

        // count ingoing
        int in_degree = 0;
        for (int destination = 0; destination < g->nV; destination++) {
            struct adjNode *curr_new = g->edges[destination];
            while (curr_new != NULL) {
                if (curr_new->v == source) {
                    in_degree++;
                }
                
                curr_new = curr_new->next;
            }
        }

        max_diffs[source] = abs(in_degree - out_degree);
    }


    // find max in max_diffs
    int max = 0;

    for (int i = 0; i < g->nV; i++) {
        if (max_diffs[i] > max) {
            max = max_diffs[i];
        }
    }


    return max;
}
