class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles: number[], h: number): number {
        let k: number
        let max = Math.max(...piles)

        // for(let i = 0; i < max; i++){
        //     let hour = this.calculateHour(piles, piles[i])
        //     // console.log("hour: ", hour)
        //     if(hour <= h){
        //         if(k == null || (hour < h && piles[i] < k)){
        //             k = piles[i]
        //         }
        //     }
        // }

        let l = 1
        let r = max
        k = max

        while(l <= r){
            // console.log("l: ", l)
            // console.log("r : ", r)

            let mid = Math.floor((l + r) / 2)
            let hour = this.calculateHour(piles, mid)

            if(hour > h){
                l = mid +1
            }else{
                k = mid
                r = mid - 1
            }
        }



        return k
    }

    calculateHour(piles: number[], k: number){
        let sum = 0
        for(let i = 0; i < piles.length; i++){
            sum = sum + Math.ceil(piles[i] / k)
        }

        return sum
    }
}

//1, 5
//4

