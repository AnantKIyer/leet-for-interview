function removeElement(nums: number[], val: number): number {

    for (let i = 0; i < nums.length; i++) {
        if(nums[i] === val) {
            nums.splice(i,1)
        }
    }
    return nums.length
};

//output - [0,1,2,3,0,4]

//expected -[0,1,4,0,3]