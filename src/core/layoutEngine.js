export class LayoutEngine {
  constructor(config = {}) {
    this.nodeWidth = config.nodeWidth || 80;
    this.nodeHeight = config.nodeHeight || 80;
    this.horizontalSpacing = config.horizontalSpacing || 40;
    this.verticalSpacing = config.verticalSpacing || 100;
  }

  calculateLayout(rootNode) {
    this.calculateSubtreeWidths(rootNode);

    const positions = new Map();
    this.assignPositions(rootNode, 0, 0, positions);

    const { width, height } = this.calculateDimensions(positions);

    return {
      positions,
      width,
      height,
    };
  }

  calculateSubtreeWidths(node) {
    if (!node.children || node.children.length === 0) {
      node._subtreeWidth = this.nodeWidth;
      return this.nodeWidth;
    }

    let totalWidth = 0;
    for (let i = 0; i < node.children.length; i++) {
      const childWidth = this.calculateSubtreeWidths(node.children[i]);
      totalWidth += childWidth;

      if (i < node.children.length - 1) {
        totalWidth += this.horizontalSpacing;
      }
    }

    node._subtreeWidth = Math.max(totalWidth, this.nodeWidth);
    return node._subtreeWidth;
  }

  assignPositions(node, x, depth, positions) {
    const y = depth * this.verticalSpacing;

    if (!node.children || node.children.length === 0) {
      positions.set(node.id, {
        x: x + this.nodeWidth / 2,
        y: y,
        node: node,
      });
      return;
    }

    let currentX = x;
    const childPositions = [];

    for (const child of node.children) {
      this.assignPositions(child, currentX, depth + 1, positions);

      const childPos = positions.get(child.id);
      childPositions.push(childPos);

      currentX += child._subtreeWidth + this.horizontalSpacing;
    }

    const firstChildX = childPositions[0].x;
    const lastChildX = childPositions[childPositions.length - 1].x;
    const parentX = (firstChildX + lastChildX) / 2;

    positions.set(node.id, {
      x: parentX,
      y: y,
      node: node,
    });
  }

  calculateDimensions(positions) {
    let maxX = 0;
    let maxY = 0;

    positions.forEach(({ x, y }) => {
      maxX = Math.max(maxX, x);
      maxY = Math.max(maxY, y);
    });

    return {
      width: maxX + this.nodeWidth,
      height: maxY + this.nodeHeight,
    };
  }

  cleanup(node) {
    delete node._subtreeWidth;
    if (node.children) {
      node.children.forEach((child) => this.cleanup(child));
    }
  }
}
