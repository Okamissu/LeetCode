function isSubsequence(s: string, t: string): boolean {
    let i = 0

    for(const char of t){
        if (s[i] === char){
            i++
        }
    }

    return s.length === i
};