class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s: string): number {
        // question:
        // có bao gồm chữ in hoa hay không? nếu in hoa thì có tính in hoa in thường là giống nhau k
        // chuỗi rỗng có hay không? có ký tự đặc biệt không
        // chó chứa dấu " " nếu chứa dấu " " có được xem là duplicate
        // 
        // c1: sliding window
        // c2: brute force duyệt qua từng substring
        
        let map = new Map()
        let i = 0;
        let j = i
        let maxLen = 0
        let currentLen = 0
        let test = 0

        while(j < s.length && test < 10){
            let char = map.get(s[j])
            if(char != undefined){
                while(char != s[i]){
                    map.set(s[i], undefined)
                    i++
                }
                i++
                
            }else{
                currentLen = j - i + 1
                maxLen = Math.max(maxLen, currentLen)
                map.set(s[j], s[j])
            }
            // console.log("map: ", map)
            j++
        }

        return maxLen
    }
}
