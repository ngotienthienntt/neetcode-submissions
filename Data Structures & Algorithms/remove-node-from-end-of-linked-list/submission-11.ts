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
     * @param {number} n
     * @return {ListNode}
     */
    removeNthFromEnd(head: ListNode | null, n: number): ListNode {
        let arr = []
        let dumphead = head
        while(dumphead){
            arr.push(dumphead)
            dumphead = dumphead.next
        }

        if(n == arr.length){
            return head.next
        }
        console.log("arr: ", arr)
        arr[arr.length - n - 1].next = arr[arr.length - n - 1]?.next?.next

        return head
    }
}
