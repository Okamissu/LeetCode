function findClosestNumber(nums: number[]): number {
    // set candidate to nums[0]
    let candidate = nums[0]

    // loop numbers from i of 1, i++, while i < nums
    // check if absolute value of nums[i] is closer to 0 than current candidate
    // absolute value is always positive so it enough to check if number is bigger
    // if absolute values of compared numbers are equal check if nums[i] is larger than candidate
    // if so set candidate to nums[i]
    for (let i = 1; i < nums.length; i++) {
        if (
            Math.abs(nums[i]) < Math.abs(candidate) ||
            (Math.abs(nums[i]) === Math.abs(candidate)) && nums[i] > candidate
        ) {
            candidate = nums[i]
        }
    }

    return candidate
};