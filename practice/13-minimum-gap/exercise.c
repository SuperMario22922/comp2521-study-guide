#include <stdbool.h>
#include <stdlib.h>

#include "exercise.h"

#include <stdio.h>

/*
couldnt get started
*/

int minDiffRecursive(struct node *tree, int level, int current_level, int *previous_key, bool *have_previous, int *best_gap);

int minDiff(struct node *tree, int level) {
    // TODO: Write your code here.

    int best_gap = 0;
    int previous_key = 0;
    bool have_previous = false;

    int answer = minDiffRecursive(tree, level, 0, &previous_key, &have_previous, &best_gap);

    return answer;
}


int minDiffRecursive(struct node *tree, int level, int current_level, int *previous_key, bool *have_previous, int *best_gap) {
    if (tree == NULL) {
        return 0;
    }

    if (level == current_level) {
        if (*have_previous == true) {
            int gap = tree->key - *previous_key;

            if (*best_gap == 0 || gap < *best_gap) {
                *best_gap = gap;
            }
        }

        *previous_key = tree->key;
        *have_previous = true;

        return 0;
    }

    minDiffRecursive(tree->left, level, current_level + 1, previous_key, have_previous, best_gap);
    minDiffRecursive(tree->right, level, current_level + 1, previous_key, have_previous, best_gap);

    return *best_gap;

}

