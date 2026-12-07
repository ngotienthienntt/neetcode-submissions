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

        let mid = slow
        // reverse mid
        let pre = null
        while(mid){
            let temp = mid.next
            mid.next = pre
            pre = mid
            mid = temp
        }

        let reseverMid = pre
        // combine
        let dumpHead = head
        while(dumpHead){
            let temp = dumpHead.next
            dumpHead.next = reseverMid
            reseverMid = temp
            dumpHead = dumpHead.next
        }
    }
}
