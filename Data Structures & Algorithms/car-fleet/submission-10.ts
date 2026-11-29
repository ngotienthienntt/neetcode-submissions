class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target: number, position: number[], speed: number[]): number {
        let positionSpeed = position.map((value, index) => {
            return {
                p: value,
                s: speed[index]
            }
        })

        positionSpeed.sort((a, b) => {return b.p - a.p})
        // console.log("position speed: ", positionSpeed)
        let stack = []
        for(let i = 0; i < positionSpeed.length; i++){
            let hour = (target - positionSpeed[i].p) / positionSpeed[i].s
            // console.lo

            if(stack.length == 0){
                stack.push(hour)
            }else{
                let largestHour = stack[stack.length - 1]
                if(hour > largestHour){
                    stack.push(hour)
                }
            }
            // console.log("stack: ", stack)
        }

        return stack.length
    }
}

// 1, 1, 7, 3, 12
