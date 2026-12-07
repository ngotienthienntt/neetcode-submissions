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
                let temp = arr[arr.length - i - 1]
                temp.next = arr[i + 1]
            }
        }

        // console.log("head: ", head)
    }
}
