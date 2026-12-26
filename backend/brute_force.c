
#include <stdio.h>
#include <string.h>
#include <ctype.h>

#define MAX 10000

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
    int matches[MAX];
    int n, m, i, j;
    int count = 0, comparisons = 0;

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

    for (i = 0; i <= n - m; i++) {
        j = 0;

        while (j < m) {
            comparisons++;

            if (text[i + j] != pattern[j])
                break;

            j++;
        }

        if (j == m)
            matches[count++] = i;
    }

    printf("MATCHES=");
    for (i = 0; i < count; i++)
        printf("%s%d", i == 0 ? "" : ",", matches[i]);

    printf("\nCOMPARISONS=%d\n", comparisons);

    return 0;
}
