class Solution {
    /**
     * @param {string[]} tokens
     * @return {number}
     */
    evalRPN(tokens: string[]): number {
        // có số 0 và phải kiểm tra chia cho không hay không? nếu có thì kết quả tra về là gì?
        // token có là rỗng không? nếu rỗng trả về 0 hay sao?
        // các ký tự trong token luôn là số hoặc operator? có cần check là ký tự khác thì loại bỏ k?
        // 1, 2, 3 +, * => (2 + 3) * 1

        const stack = []
        let i = 0
        while(i < tokens.length){
            if(["+", "-", "*", "/"].includes(tokens[i])){
                let number1 = stack.pop()
                let number2 = stack.pop()
                number1 = +number1
                number2 = +number2
                let result

                if(tokens[i] == "+"){
                    result = number2 + number1
                }else if(tokens[i] == "-"){
                    result = number2 - number1
                }else if(tokens[i] == "*"){
                    result = number2 * number1
                }else if(tokens[i] == "/"){
                    // result = parseInt(`${number2 / number1}`)
                    result = Math.trunc(number2 / number1)

                    // result = parseInt(`${number2 / number1}`)

                    // c1: Math.truncate
                    // c2: if result > 0 use Mat.floor, result < 0, math.ceil
                    // c3: partin
                }

                stack.push(result)
            }else{
                stack.push(tokens[i])
            }
            i++
            // console.log("stack: ", stack)
        }

        return stack[0]

    }
}

// 22
