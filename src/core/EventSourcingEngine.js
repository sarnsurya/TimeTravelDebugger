import { TimelineNode } from "./TimelineNode.js";
import { deepEqual, diffStates } from "./diffEngine.js";

/**
 * EventSourcingEngine - Core time travel debugger engine.
 * Implements event sourcing with immutable state and branching timelines.
 *
 * Key principles:
 * 1. State is never mutated - only derived by replaying events
 * 2. Events are append-only (stored in tree structure)
 * 3. Supports branching timelines when dispatching from past states
 * 4. All operations are pure and deterministic
 */
export class EventSourcingEngine {
  constructor(reducer, initialState) {
    this.reducer = reducer;
    this.initialState = initialState;

    this.root = new TimelineNode(null, null, initialState);
    this.currentNode = this.root;

    this.listeners = [];
  }

  subscribe(listener) {
    this.listeners.push(listener);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener);
    };
  }

  notify() {
    this.listeners.forEach((listener) => listener());
  }

  dispatchEvent(event) {
    const newState = this.reducer(this.currentNode.state, event);

    const newNode = new TimelineNode(event, this.currentNode, newState);

    this.currentNode = newNode;

    this.notify();
  }

  goBack() {
    if (this.currentNode.parent) {
      this.currentNode = this.currentNode.parent;
      this.notify();
      return true;
    }
    return false;
  }

  goForward() {
    if (this.currentNode.children.length > 0) {
      this.currentNode = this.currentNode.children[0];
      this.notify();
      return true;
    }
    return false;
  }

  jumpToNode(nodeId) {
    const node = this.findNodeById(nodeId, this.root);
    if (node) {
      this.currentNode = node;
      this.notify();
      return true;
    }
    return false;
  }

  findNodeById(nodeId, node) {
    if (node.id === nodeId) {
      return node;
    }

    for (const child of node.children) {
      const found = this.findNodeById(nodeId, child);
      if (found) return found;
    }

    return null;
  }

  getCurrentState() {
    return this.currentNode.state;
  }

  getCurrentNode() {
    return this.currentNode;
  }

  getTimeline() {
    return this.root;
  }

  getEventHistory() {
    return this.currentNode.getEventHistory();
  }

  getAllNodes() {
    const nodes = [];
    const queue = [this.root];

    while (queue.length > 0) {
      const node = queue.shift();
      nodes.push(node);
      queue.push(...node.children);
    }

    return nodes;
  }

  rebuildState(targetNode) {
    const events = targetNode.getEventHistory();
    let state = this.initialState;

    for (const event of events) {
      state = this.reducer(state, event);
    }

    return state;
  }

  validateNode(node) {
    const rebuiltState = this.rebuildState(node);

    const isValid = deepEqual(rebuiltState, node.state);

    if (!isValid) {
      return {
        valid: false,
        differences: diffStates(rebuiltState, node.state),
      };
    }

    return { valid: true };
  }
}
