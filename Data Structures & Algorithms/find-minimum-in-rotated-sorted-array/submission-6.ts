class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    findMin(nums: number[]): number {
        // array len n sorted ascending

        // c1: duyệt qua từng cái nếu hết tăng dần thì chính là minimum nếu k có cái nào thì lấy cái đầu tiên của mảng

        // c2: dùng binary search

        let l = 0;
        let r = nums.length - 1
        let min = nums[0]
        while(l <= r){
            let mid = Math.floor((l + r) / 2)
            // console.log("l: ", l)
            // console.log("r: ", r)
            // console.log("mid: ", mid)


            if(nums[mid] >= nums[l]){
                l = mid + 1
            }else{
                r = mid - 1
            }

            if(nums[mid + 1] < min)
                    min = nums[mid + 1]

            if(nums[mid - 1] < min)
                    min = nums[mid - 1]
        }

        return min
    }
}

// 0, 1
// mid = 0
// 1, 1
// mid = 1

