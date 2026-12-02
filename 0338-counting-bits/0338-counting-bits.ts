function countBits(n: number): number[] {
    const result: number[] = new Array(n+1)

    for(let i = 0; i <=n; i++){
        let count = 0
        let num = i

        while(num > 0){
            count += num & 1
            num >>= 1
        }
        result[i] = count
    }
    return result
};