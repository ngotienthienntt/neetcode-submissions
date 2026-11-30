class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    threeSum(nums: number[]): number[][] {
        // what is dublicate?
        let map = new Map()
        let output = []
        nums.sort((a, b) => a - b)
        // console.log("nums: ", nums)

        for(let i = 0; i < nums.length; i++){
            if(map.get(nums[i])) continue

            let j = i + 1
            let k = nums.length - 1
            while(j < k){
                if(nums[j] + nums[k] == -nums[i]){
                    
                    if(map.get(nums[i]) != [nums[i], nums[j], nums[k]].join(",")){
                        output.push([nums[i], nums[j], nums[k]])
                        map.set(nums[i], [nums[i], nums[j], nums[k]].join(","))
                    }
                    // console.log("i = ", i)
                    // console.log("output: ", output)

                    j++
                    k--
                } else if(nums[j] + nums[k] > -nums[i]){
                    k--
                }else{
                    j++
                }
            }
        }

        return output
    }
}
