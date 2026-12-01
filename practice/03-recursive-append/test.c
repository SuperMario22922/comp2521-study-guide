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
    case 1: { // Join after the tail
        List left = buildTestList((int[]){4, 2}, 2);
        List right = buildTestList((int[]){7, 9}, 2);
        struct node *original[4];
        int n = 0;
        struct node *curr = left->first;
        while (curr != NULL) {
            original[n++] = curr;
            curr = curr->next;
        }
        curr = right->first;
        while (curr != NULL) {
            original[n++] = curr;
            curr = curr->next;
        }
        struct node *head = append(left->first, right->first);
        bool reused = true;
        curr = head;
        for (int i = 0; i < n; i++) {
            if (curr != original[i]) {
                reused = false;
                break;
            }
            curr = curr->next;
        }
        if (reused && curr == NULL) {
            fputs("@@RESULT@@", stdout);
            printNodes(head);
            puts("; reused nodes");
        } else {
            resultText("wrong links or new nodes");
        }
        for (int i = 0; i < n; i++) {
            free(original[i]);
        }
        free(left);
        free(right);
        break;
    }
    case 2: { // First empty
        List left = buildTestList((int[]){0}, 0);
        List right = buildTestList((int[]){8}, 1);
        struct node *original[1];
        int n = 0;
        struct node *curr = left->first;
        while (curr != NULL) {
            original[n++] = curr;
            curr = curr->next;
        }
        curr = right->first;
        while (curr != NULL) {
            original[n++] = curr;
            curr = curr->next;
        }
        struct node *head = append(left->first, right->first);
        bool reused = true;
        curr = head;
        for (int i = 0; i < n; i++) {
            if (curr != original[i]) {
                reused = false;
                break;
            }
            curr = curr->next;
        }
        if (reused && curr == NULL) {
            fputs("@@RESULT@@", stdout);
            printNodes(head);
            puts("; reused nodes");
        } else {
            resultText("wrong links or new nodes");
        }
        for (int i = 0; i < n; i++) {
            free(original[i]);
        }
        free(left);
        free(right);
        break;
    }
    case 3: { // Second empty
        List left = buildTestList((int[]){1}, 1);
        List right = buildTestList((int[]){0}, 0);
        struct node *original[1];
        int n = 0;
        struct node *curr = left->first;
        while (curr != NULL) {
            original[n++] = curr;
            curr = curr->next;
        }
        curr = right->first;
        while (curr != NULL) {
            original[n++] = curr;
            curr = curr->next;
        }
        struct node *head = append(left->first, right->first);
        bool reused = true;
        curr = head;
        for (int i = 0; i < n; i++) {
            if (curr != original[i]) {
                reused = false;
                break;
            }
            curr = curr->next;
        }
        if (reused && curr == NULL) {
            fputs("@@RESULT@@", stdout);
            printNodes(head);
            puts("; reused nodes");
        } else {
            resultText("wrong links or new nodes");
        }
        for (int i = 0; i < n; i++) {
            free(original[i]);
        }
        free(left);
        free(right);
        break;
    }
    case 4: { // Both empty
        List left = buildTestList((int[]){0}, 0);
        List right = buildTestList((int[]){0}, 0);
        struct node *original[1];
        int n = 0;
        struct node *curr = left->first;
        while (curr != NULL) {
            original[n++] = curr;
            curr = curr->next;
        }
        curr = right->first;
        while (curr != NULL) {
            original[n++] = curr;
            curr = curr->next;
        }
        struct node *head = append(left->first, right->first);
        bool reused = true;
        curr = head;
        for (int i = 0; i < n; i++) {
            if (curr != original[i]) {
                reused = false;
                break;
            }
            curr = curr->next;
        }
        if (reused && curr == NULL) {
            fputs("@@RESULT@@", stdout);
            printNodes(head);
            puts("; reused nodes");
        } else {
            resultText("wrong links or new nodes");
        }
        for (int i = 0; i < n; i++) {
            free(original[i]);
        }
        free(left);
        free(right);
        break;
    }
    default:
        return 2;
    }
    return 0;
}
