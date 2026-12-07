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
        // find mid

        let slow = head
        let fast = head

        while(fast?.next){
            slow = slow?.next
            fast = fast?.next?.next
        }

        // revert mid to end
        let mid = slow
        let pre = null
        while(mid){
            let temp = mid.next
            mid.next = pre
            pre = mid
            mid = temp
        }

        let reverseMid = pre

        // console.log("pre: ", pre)
        // console.log("head: ", head)

        // combine link list
        let dumpHead = head
        while(dumpHead){
            let temp = dumpHead.next
            dumpHead.next =  reverseMid
            reverseMid = temp
            dumpHead = dumpHead.next
        }

        // console.log("head2: ", head)


    }
}
// 0, 1, 2, 3, 4, 5
// 2-> 1 ->0

