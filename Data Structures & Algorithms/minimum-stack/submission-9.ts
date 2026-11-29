class MinStack {
    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    // c1: use 2 stack
    // stack 1: save value
    // stack 2: history of min
    stack = []
    historyMin = []
    
    push(val: number): void {
        this.stack.push(val)
        if(this.historyMin.length <= 0){
            this.historyMin.push(val)
        }else{
            if(this.historyMin[this.historyMin.length - 1] >= val){
                this.historyMin.push(val)
            }
        }
    }

    /**
     * @return {void}
     */
    pop(): void {
        let popVal = this.stack.pop()
        if(this.historyMin[this.historyMin.length - 1] == popVal){
            this.historyMin.pop()
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length - 1]
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.historyMin[this.historyMin.length - 1]
    }
}

// 3, 8, 4, 1, 6, 9
// 0, 5, 1, -2, 5, 8
// 3, 3, 3, 3, 1, 1
