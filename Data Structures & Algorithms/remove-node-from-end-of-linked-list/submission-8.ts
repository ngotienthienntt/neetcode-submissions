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
        // c3: dùng 2 con trỏ chạy cách nhau n, khi nào con trỏ phía trước đến end thì con trỏ
        // còn lại đến n

        let p1 = head
        let p2 = head
        let nth = 0

        while(p1){
            p1 = p1.next
            if(nth == n + 1){
                p2 = p2.next
            }else{
                nth++
            }
        }

        if(nth == n){
            head = head.next
        }else{
            p2.next = p2.next?.next
        }

        return head

    }
}

// 2, 1
// p1 = 2, p2 = 2, nth = 0
// p1 = 1, p2 = 2, nth = 1
// p1 = null, p2 = 2, nth == 2
