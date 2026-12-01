class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    searchMatrix(matrix: number[][], target: number): boolean {
        let rowLen = matrix.length //3
        let columnLen = matrix[0].length // 4

        let l = 0;
        let r = rowLen - 1 // 2
        let selectRow
        while (l < r){
            let mid = Math.floor((l + r) / 2)
            if(matrix[mid][0] <= target && matrix[mid][columnLen - 1] >= target){
                selectRow = mid
                break;
            }else if (matrix[mid][0] > target){
                r = mid - 1
            }else{
                l = mid + 1
            }
        }
        // console.log("select Row: ", selectRow)

        // return

        if(selectRow == undefined){
            selectRow = l
        }

        // console.log("select Row: ", selectRow)

        let l1 = 0
        let r1 = columnLen - 1
        let test = 0

        while(l1 <= r1){
            let mid = Math.floor((l1 + r1) / 2)
            // console.log("mid: ", mid)
            // console.log("l1: ", l1)
            // console.log("r1: ", r1)
            // test++

            
            if(matrix[selectRow][mid] > target){
                r1 = mid - 1
            }else if (matrix[selectRow][mid] < target){
                l1 = mid + 1
            }else{
                return true
            }
        }

        return false
    }
}
