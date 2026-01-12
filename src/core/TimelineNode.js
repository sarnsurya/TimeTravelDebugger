import { v4 as uuidv4 } from "uuid";

export class TimelineNode {
  constructor(event, parent, state) {
    this.id = uuidv4();
    this.event = event;
    this.parent = parent;
    this.children = [];
    this.state = state;
    this.timestamp = new Date().toISOString();

    if (parent) {
      parent.children.push(this);
    }
  }

  isLeaf() {
    return this.children.length === 0;
  }

  getPath() {
    const path = [];
    let current = this;
    while (current) {
      path.unshift(current);
      current = current.parent;
    }
    return path;
  }

  getEventHistory() {
    return this.getPath()
      .map((node) => node.event)
      .filter(Boolean);
  }
}
