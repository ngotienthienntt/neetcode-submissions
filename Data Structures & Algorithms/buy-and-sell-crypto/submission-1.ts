class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices: number[]): number {
        // c1: duyệt qua mua ở từng ngày rồi bán ở những ngày còn lại xem ngày nào là lời nhất
        // c2: 

        let i = 0
        let j = i + 1
        let maxProfit = 0

        while (j < prices.length){
            if(prices[j] > prices[i]){
                let profit = prices[j] - prices[i]
                maxProfit = Math.max(maxProfit, profit)
            }else{
                i = j
            }
            
            j++

        }

        return maxProfit
    }
}
