class Solution {
    /**
     * @param {string} s
     * @param {number} k
     * @return {number}
     */
    characterReplacement(s: string, k: number): number {
        let maxLen = 0
        for(let i = 0; i < s.length; i++){
            if(i > 0 && s[i] == s[i - 1 ]) continue
            let numberReplace = k
            let j = i
            let z = i
            while(j < s.length || z >= 0 ){
                // console.log("i = ", i)
                // console.log("j = ", j)
                // console.log("z = ", z)
                if(j < s.length){
                    if(numberReplace == 0 && s[j] != s[i]) break;

                    if(s[j] != s[i]){
                        numberReplace--
                    }

                    let len = j - i + 1
                    maxLen = Math.max(maxLen, len)
            
                    j++
                }else{
                    if(numberReplace == 0 && s[z] != s[i]) break;

                    if(s[z] != s[i]){
                        numberReplace--
                    }

                    let len = j - z
                    maxLen = Math.max(maxLen, len)
                    z--
                }
                
            }
        }

        // for(let i = s.length - 1; i >= 0; i--){
        //     let numberReplace = k
        //     let j = i
        //     while(j >= 0){
        //         if(numberReplace == 0 && s[j] != s[i]) break;

        //         if(s[j] != s[i]){
        //             numberReplace--
        //         }

        //         let len = i - j + 1
        //         maxLen = Math.max(maxLen, len)
        //         j--
        //     }
        // }

        return maxLen
    }
}
