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
        // use array to reverseHead
        let arr = []
        let dumpHead = head
        while(dumpHead){
            let temp = dumpHead.next
            dumpHead.next = null
            arr.push(dumpHead)
            dumpHead = temp
        }

        let mid = Math.floor(arr.length / 2)
        for(let i = 0; i < mid; i++){
            arr[i].next = arr[arr.length - i - 1]
            if(arr.length - i - 1 != i + 1){
                arr[arr.length - i - 1].next = arr[i + 1]
            }
        }
    }
}
