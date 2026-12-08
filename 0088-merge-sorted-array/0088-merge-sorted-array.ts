/**
 Do not return anything, modify nums1 in-place instead.
 */
function merge(nums1: number[], m: number, nums2: number[], n: number): void {
    let x = m - 1
    let y = n - 1

    for (let z = m + n - 1; z >= 0; z--) {
        if (x < 0) {
            nums1[z] = nums2[y]
            y--
        }
        else if (y < 0) {
            break;
        }
        else if (nums1[x] > nums2[y]) {
            nums1[z] = nums1[x]
            x--
        }
        else {
            nums1[z] = nums2[y]
            y--
        }
    }
};