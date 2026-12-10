function isSubsequence(s: string, t: string): boolean {
    let i = 0;

    for (const char of t) {
        if (char === s[i]) {
            i++;
        }

    }

    return i === s.length;
}
