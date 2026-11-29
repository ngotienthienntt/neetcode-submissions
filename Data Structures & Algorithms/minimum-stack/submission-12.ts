class MinStack {
    constructor() {}

    /**
     * @param {number} val
     * @return {void}
     */
    // c2: Dùng phép trừ
    // Lấy phần tử hiện tại trừ cho min
    // // khi push thêm phần tử
    // nếu âm thì thay min là số hiện tại nếu không thì tiếp tục giữ min
    // // khi pop lấy phần tử ra
    // lấy min + phần tử hiện tại để lấy được giá trị gốc
    // nếu gặp phần tử âm thì giá trị gốc chính là min, đổi min cũ = min hiện tại - phần tử hiện đang xét trong stack

    stack = []
    min = null
    push(val: number): void {
        if(this.min == null){
            this.min = val
        }

        let resultMin = val - this.min
        this.stack.push(resultMin)

        if(resultMin < 0){
            this.min = val
        }
    }

    // stack[i] = val(min mới) - min cũ
    // min cũ = val - stack[i]

    /**
     * @return {void}
     */
    pop(): void {
        let popVal = this.stack.pop()

        if(popVal < 0){
            this.min = this.min - popVal
        }

        if(this.stack.length == 0){
            this.min = null
        }
    }

    /**
     * @return {number}
     */
    top(): number {
        return this.stack[this.stack.length - 1] < 0 ? this.min : this.min + this.stack[this.stack.length - 1]
    }

    /**
     * @return {number}
     */
    getMin(): number {
        return this.min
    }
}

// 
// 
// min -1
