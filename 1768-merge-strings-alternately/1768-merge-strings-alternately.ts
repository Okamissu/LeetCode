function mergeAlternately(word1: string, word2: string): string {
    const result: string[] = []
    const minLength = Math.min(word1.length, word2.length)

    for(let i = 0; i < minLength; i++){
        result.push(word1[i], word2[i])
    }

    return result.join("") + word1.slice(minLength) + word2.slice(minLength)
}
