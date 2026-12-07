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
        // c1: use array to store node
        // c2: đảo ngược list-> remove nth node -> đảo ngược lại
        // c3: dùng 2 con trỏ chạy cách nhau n, khi nào con trỏ phía trước đến end thì con trỏ
        // còn lại đến n
        // c4: dùng đệ quy để biết được node hiện tại là cách end bao nhiêu

        //c4
        let firtHeadTh = this.removeNth(head, n)
        if(firtHeadTh == n){
            head = head.next
        }

        return head
    }

    removeNth(root: ListNode, n: number): number{
        if(!root) return 0

        let currentNth = 1 + this.removeNth(root.next, n)

        if(currentNth == n + 1){
            root.next = root?.next?.next
        }

        return currentNth
    }
}
