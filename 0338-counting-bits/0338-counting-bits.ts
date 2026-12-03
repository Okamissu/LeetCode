function countBits(n: number): number[] {
    const result: number[] = Array(n+1).fill(0)

    for(let i = 1; i <= n; i++){
        result[i] = result[i >> 1] + (i & 1) // bit count of i === result[rshift of i by 1] + last bit count
    }
   
    return result
};