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
        // c2: đảo ngược list-> remove nth node -> đảo ngược lại
        
        //đảo ngược
        let dumpHead = head
        let pre = null
        
        while(dumpHead){
            let temp = dumpHead.next
            dumpHead.next = pre
            pre = dumpHead
            dumpHead = temp
        }
        // console.log("pre: ", pre)
        /// pre chính là head đảo ngược
        // remove nth
        let nth = 1
        let dumpPre = pre
        while(pre){

            if(n == 1){
                // tại sao là dumpPre chứ k phải pre vì nếu pre = pre.next thì thay đổi pre chứ k phải reference như next nên dumpPre sẽ vẫn giữ giá trị cũ
                dumpPre = dumpPre.next
                break;
            }
            if(nth == n - 1){
                pre.next = pre?.next.next
                break
            }
            pre = pre.next
            nth++
        }
        // console.log("pre: ", pre)

        // đảo ngược lại
        let preReverse = null
        while(dumpPre){
            let temp = dumpPre.next
            dumpPre.next = preReverse
            preReverse = dumpPre
            dumpPre = temp
        }

        return preReverse

    }
}
