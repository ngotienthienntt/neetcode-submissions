/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode} head
     * @return {void}
     */
    reorderList(head: ListNode | null): void {
        let arr = []

        let dumpHead = head
        while(dumpHead){
            let temp = dumpHead.next
            // Tại sao phải set dumpHead.next = null trước khi push vào array
            // vì nếu không set = null thì next sẽ vẫn lưu giá trị của những node khác
            // ở bước duyệt qua mảng khi trỏ next ở mid sẽ dẫn tới circle reference làm cho
            // việt duyệt qua listNode bị lặp vô ha·
            dumpHead.next = null
            arr.push(dumpHead)
            dumpHead = temp
        }

        // console.log("arr: ", arr)
        let mid = Math.floor(arr.length / 2) // 2
        // console.log("mid: ", mid)
        for(let i = 0; i < mid; i++){ // 0, 1
            // console.log("i = ", i)
            // console.log("arr: ", arr)

            arr[i].next = arr[arr.length - i - 1]
            if(arr.length - i - 1 != i + 1){
                arr[arr.length - i - 1].next = arr[i + 1]
            }
        }

        // console.log("head: ", head)
    }
}
