function longestCommonPrefix(strs: string[]): string {
    if(strs.length === 0) return ""

    let prefix = ""

    for(let i = 0; i < strs[0].length; i++){
        // check if any letter is not the same
        // if so - break the loop
        if (strs.some(str => str[i] !== strs[0][i])) break
        // if not - add character to prefix string
        prefix += strs[0][i]
    }

    return prefix
}