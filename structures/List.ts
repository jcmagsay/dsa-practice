export class ListNode {
  constructor(
    public val = 0,
    public next: ListNode | null = null,
  ) {}
}
export const listFrom = (values: number[]): ListNode | null => {
  const dummy = new ListNode();
  let tail = dummy;
  for (const value of values) {
    tail.next = new ListNode(value);
    tail = tail.next;
  }
  return dummy.next;
};
export const listValues = (head: ListNode | null): number[] => {
  const values: number[] = [];
  for (let node = head; node; node = node.next) values.push(node.val);
  return values;
};
