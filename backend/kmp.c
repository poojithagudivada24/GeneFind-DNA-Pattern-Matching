
#include <stdio.h>
#include <string.h>
#include <ctype.h>

#define MAX 10000

void buildLPS(char pattern[], int m, int lps[]) {
    int len = 0;
    int i = 1;

    lps[0] = 0;

    while (i < m) {
        if (pattern[i] == pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len != 0)
                len = lps[len - 1];
            else {
                lps[i] = 0;
                i++;
            }
        }
    }
}

int isValidDNA(char str[]) {
    int i;

    for (i = 0; str[i] != '\0'; i++) {
        char ch = toupper((unsigned char)str[i]);

        if (ch != 'A' && ch != 'T' &&
            ch != 'G' && ch != 'C')
            return 0;
    }

    return 1;
}

int main() {
    char text[MAX], pattern[MAX];
    int lps[MAX];
    int matches[MAX];
    int n, m, i = 0, j = 0;
    int comparisons = 0, count = 0;

    if (fgets(text, sizeof(text), stdin) == NULL ||
        fgets(pattern, sizeof(pattern), stdin) == NULL)
        return 1;

    text[strcspn(text, "\r\n")] = '\0';
    pattern[strcspn(pattern, "\r\n")] = '\0';

    if (!isValidDNA(text) || !isValidDNA(pattern) ||
        text[0] == '\0' || pattern[0] == '\0')
        return 1;

    for (i = 0; text[i] != '\0'; i++)
        text[i] = toupper((unsigned char)text[i]);

    for (i = 0; pattern[i] != '\0'; i++)
        pattern[i] = toupper((unsigned char)pattern[i]);

    n = strlen(text);
    m = strlen(pattern);

    buildLPS(pattern, m, lps);

    i = 0;
    j = 0;

    while (i < n) {
        comparisons++;

        if (text[i] == pattern[j]) {
            i++;
            j++;
        }

        if (j == m) {
            matches[count++] = i - j;
            j = lps[j - 1];
        } else if (i < n && text[i] != pattern[j]) {
            if (j != 0)
                j = lps[j - 1];
            else
                i++;
        }
    }

    printf("LPS=");
    for (i = 0; i < m; i++)
        printf("%s%d", i == 0 ? "" : ",", lps[i]);

    printf("\nMATCHES=");
    for (i = 0; i < count; i++)
        printf("%s%d", i == 0 ? "" : ",", matches[i]);

    printf("\nCOMPARISONS=%d\n", comparisons);

    return 0;
}
