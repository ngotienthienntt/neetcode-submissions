class Solution {
    /**
     * @param {number[]} temperatures
     * @return {number[]}
     */
    dailyTemperatures(temperatures: number[]): number[] {
        const stack = [{temp: temperatures[0], index: 0}]
        const output = new Array(temperatures.length).fill(0)

        for(let i = 1; i < temperatures.length; i++){

            
            let top = stack[stack.length - 1]
            while(top.temp < temperatures[i]){
                output[top.index] = i - top.index
                stack.pop()
                
                if(stack.length == 0) break

                top = stack[stack.length - 1]
            }
               
            stack.push({temp: temperatures[i], index: i})
            
        }

        return output

    }
}
