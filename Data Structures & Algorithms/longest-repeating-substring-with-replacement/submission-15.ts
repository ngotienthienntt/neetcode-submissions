class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    // create window with l and r point (r to s.length)
    // count s[r] frequence and find max frequenct
    // if(r - l + 1 - max frequence > k) move l++
    // compare to find max len by maxlen and r - l + 1
    characterReplacement(s: string, k: number): number {
        let res = 0;
        let l = 0;
        let r = 0;
        let map = new Map()
        let maxF = 0

        while(r < s.length){
            map.set(s[r], (map.get(s[r]) || 0) + 1)
            maxF = Math.max(maxF, map.get(s[r]))

            if(r - l + 1 - maxF > k){
                map.set(s[l], map.get(s[l]) - 1)
                l++
            }

            res = Math.max(res, r - l + 1)
            r++
        }

        return res
    }
}
