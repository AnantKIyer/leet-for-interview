/**
 Do not return anything, modify nums1 in-place instead.
 */
 function merge(nums1: number[], m: number, nums2: number[], n: number): void {
    console.log(nums1, m, nums2, n);
    if (n < 1) { 
        console.log(nums1);
    }
    else {

        let actualLength = nums1.length - m;
        console.log("Actual Length", actualLength);
        console.log(m)
        let j = 0;
        for (let i = m; i < nums1.length; i++) {
            nums1[i] = nums2[j];
            j++;
        }
        console.log(nums1.sort((a, b) => a - b));
    }

}