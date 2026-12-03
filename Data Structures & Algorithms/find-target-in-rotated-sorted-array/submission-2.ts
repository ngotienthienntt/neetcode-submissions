class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums: number[], target: number): number {
        // mid > target => l < target || l > target
        // mid < target => r > target  || 

        let l = 0;
        let r = nums.length - 1

        while(l <= r){
            let mid = Math.floor((l + r) / 2)

            if(nums[mid] == target) return mid

            if(nums[mid] >= nums[l]){
                if(nums[mid] > target){
                    if(target >= nums[l]){
                        r = mid - 1
                    }else{
                        l = mid + 1
                    }
                }else{
                    l = mid + 1
                }
            }else{
                if(target < nums[mid]){
                    r = mid - 1
                }else{
                    if(target > nums[r]){
                        r = mid - 1
                    }else{
                        l = mid + 1
                    }
                }
            }
        }

        return -1
    }
}

//, 5, 6, 1, 2, 3, 4
// xet mid đagn ở phía bên nào của rotated array bằng cách so sánh với l

// l = 0, r =1
// mid = 0
