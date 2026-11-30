class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights: number[]): number {

        let l = 0;
        let r = heights.length - 1
        let maxW = Math.min(heights[l], heights[r]) * (r - l)

        while(l < r){
            if(Math.min(heights[l], heights[r]) * (r - l) > maxW){
                maxW = Math.min(heights[l], heights[r]) * (r - l)
            }

            if(heights[l] < heights[r]){
                l++
            }else{
                r--
            }
        }

        return maxW
    }
}
