class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        let map = new Map()
        let i = 0;
        let j = i
        let maxLen = 0
        let currentLen = 0

        while(j < s.length){
            let existPosition = map.get(s[j])
            if(existPosition != undefined && existPosition >= i){
                map.set(s[j], j)
                i = existPosition + 1
            }else{
                currentLen = j - i + 1
                maxLen = Math.max(maxLen, currentLen)
                map.set(s[j], j)
            }
            // console.log("i : ", i)
            // console.log("j : ", j)
            // console.log("map: ", map)
            j++
        }

        return maxLen
    }
}
