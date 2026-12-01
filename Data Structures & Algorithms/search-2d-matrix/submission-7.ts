class Solution {
    /**
     * @param {number[][]} matrix
     * @param {number} target
     * @return {boolean}
     */
    // Tình tổng số lượng ô của matrix và dựa vào phép chia lấy phân nguyên và dư cho số lượng column
    // để xác định được vị trí ô đang duyệt( lưu ý chỉ cần chia cho column k cần chia cho row)
    searchMatrix(matrix: number[][], target: number): boolean {
        // m với n is alway > 0?
        // is exist duplicate?
        let rowLen = matrix.length
        let columnLen = matrix[0]?.length
        let total = rowLen * columnLen

        let l = 0
        let r = total - 1
        let test = 0 
        // console.log("l: ", l)
        // console.log("r: ", total)

        while(l <= r){
            let mid = Math.floor((l + r)  / 2)
            let row = Math.floor(mid / columnLen)
            let column = (mid % columnLen)
            // console.log("mid: ", mid)
            // console.log("row: ", row)
            // console.log("column: ", column)

            // if(row < 0 || column < 0 || row >= rowLen || column >= columnLen) return false


            // console.log("test", test++)

            if(matrix[row][column] > target){
                r = mid - 1
            }else if (matrix[row][column] < target){
                l = mid + 1
            }else{
                return true
            }
        }

        return false
    }
}
// 6 => 6/3 => 2, 6 % 4 = 2

// 
// row 3 => 0, 1, 2
// column = 4 => 0, 1, 2, 3,
// => 2, 3
// total 12
//10/4 = 2
// 11%4 = 3
