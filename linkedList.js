

class Node {
    constructor(value = null, nextNode = null) {
        this.value = value;
        this.nextNode = nextNode;
    }
};

export default class LinkedList {
    constructor() {
        this.head = null;
    }

    append(value) {
        const newNode = new Node(value);

        if (!this.head) {
            this.head = newNode;
            return;
        }
        let current = this.head;
        while (current.nextNode) {
            current = current.nextNode;
        }
        current.nextNode = newNode;
    }

    prepend(value) {
        const newNode = new Node(value, this.head);
        this.head = newNode;
    }

    size() {
        let count = 0;
        let current = this.head
        while (current !== null) {
            count++
            current = current.nextNode;
        }
        console.log(count);
        return count;
    }

    getHead() {
        if (!this.head) {
            return;
        }
        let current = this.head;
        console.log(current.value);
        return current.value;
    }

    tail() {
        let current = this.head;
        while (current.nextNode !== null) {
            current = current.nextNode;
        }
        console.log(current.value);
        return current.value;
    }

    at(index) {
        let count = 0;
        let current = this.head
        while (count < index) {
            current = current.nextNode;
            count++
        }
        console.log(current.value);
        return current.value;
    }

    pop() {

        if (!this.head) return null
        if (!this.head.nextNode) {
            const value = this.head.value;
            this.head = null;
            return value;
        }

        let current = this.head;
        while (current.nextNode.nextNode !== null) {
            current = current.nextNode;
        }
        const value = current.nextNode.value;
        current.nextNode = null;
        return value;
    }

    contains(value) {
        let current = this.head;
        while (current.nextNode !== null) {
            if (value === current.value) {
                console.log(true);
                return true;
            }
            current = current.nextNode;
        }
        console.log(false);
        return false;

    }

    find(value) {
        let current = this.head;
        let index = 0;
        while (current.nextNode !== null) {
            if (value === current.value) {
                console.log(index);
                return index;
            }
            current = current.nextNode;
            index++;
        }
        console.log(null);
        return null;

    }

    toString() {
        let current = this.head;
        let answer = "";
        while (current.nextNode !== null) {
            answer += `( ${current.value} ) -> `;
            current = current.nextNode;
        }
        answer += "null"
        return answer;

    }

}
