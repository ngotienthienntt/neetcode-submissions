class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    // sliding window
    // iterate through distinct character
    // with each character, create a window with l and r through string s
    // if(s[r] == current character) count character ++
    //  check valid character by r - l + 1 - count > k (lúc này window k còn valid nữa)
    // move left ++ cho đến khi nào windown valid bằng cách if (s[l] == character) then count --

    // set lại maxLen replace by Max(maxLen, r - l + 1)
    // r - l + 1 is len of window
    characterReplacement(s: string, k: number): number {
        let res = 0;
        let set = new Set(s)

        for(let c of set){
            let l = 0;
            let count = 0;
            for(let r = 0; r < s.length; r++){
                if(s[r] == c) count++

                while(r - l + 1 - count > k){
                    if(s[l] == c) count--
                    l++
                }

                res = Math.max(res, r - l + 1)
            }
        }

        return res
    }
}
