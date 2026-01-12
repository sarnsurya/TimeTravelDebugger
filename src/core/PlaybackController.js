export class PlaybackController {
  constructor(engine) {
    this.engine = engine;
    this.isPlaying = false;
    this.speed = 1; // 1x, 5x, 10x
    this.intervalId = null;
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

  getNextNode() {
    const currentNode = this.engine.getCurrentNode();

    if (currentNode.children.length === 0) {
      return null;
    }

    if (currentNode.children.length > 1) {
      return null;
    }

    return currentNode.children[0];
  }

  getIntervalDelay() {
    const delays = {
      1: 1000,
      5: 200,
      10: 100,
    };
    return delays[this.speed] || 1000;
  }

  step() {
    const nextNode = this.getNextNode();

    if (!nextNode) {
      this.pause();
      return;
    }

    this.engine.jumpToNode(nextNode.id);
  }

  play() {
    if (this.isPlaying) {
      return;
    }

    const nextNode = this.getNextNode();
    if (!nextNode) {
      this.notify();
      return;
    }

    this.isPlaying = true;
    this.notify();

    this.intervalId = setInterval(() => {
      this.step();
    }, this.getIntervalDelay());
  }

  pause() {
    if (!this.isPlaying) {
      return;
    }

    this.isPlaying = false;

    if (this.intervalId) {
      clearInterval(this.intervalId);
      this.intervalId = null;
    }

    this.notify();
  }

  setSpeed(speed) {
    if (![1, 5, 10].includes(speed)) {
      throw new Error("Speed must be 1, 5, or 10");
    }

    this.speed = speed;

    if (this.isPlaying) {
      this.pause();
      this.play();
    } else {
      this.notify();
    }
  }

  canPlay() {
    return this.getNextNode() !== null;
  }

  isAtBranchPoint() {
    const currentNode = this.engine.getCurrentNode();
    return currentNode.children.length > 1;
  }

  isAtEnd() {
    const currentNode = this.engine.getCurrentNode();
    return currentNode.children.length === 0;
  }

  getState() {
    return {
      isPlaying: this.isPlaying,
      speed: this.speed,
      canPlay: this.canPlay(),
      isAtBranchPoint: this.isAtBranchPoint(),
      isAtEnd: this.isAtEnd(),
    };
  }

  destroy() {
    this.pause();
    this.listeners = [];
  }
}
