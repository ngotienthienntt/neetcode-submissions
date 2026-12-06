class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    // create window with l and r point
    // create a map to check valid character
    // if len of valid string = s1 return true
    // if character is not valid then l++ and revert map until s[l] == s[r]
    checkInclusion(s1: string, s2: string): boolean {
        let map = new Map()

        for(let c of s1){
            map.set(c, (map.get(c) || 0) + 1)
        }

        let l = 0;
        let r = 0;
        let lenValid = 0
        while(r < s2.length){
            let existC = map.get(s2[r])

            if(existC){
                lenValid++
                if(lenValid == s1.length) return true

                map.set(s2[r], existC - 1)
            }else{
                while(s2[l] != s2[r]){
                    map.set(s2[l], map.get(s2[l]) + 1)
                    l++
                    lenValid--
                }

                if(map.get(s2[l])){
                    map.set(s2[l], map.get(s2[l]) + 1)
                    lenValid--
                }
                l++
            }
            r++
        }

        return false

    }
}
