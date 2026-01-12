const isPlainObject = (value) => {
  return (
    value !== null &&
    typeof value === "object" &&
    !Array.isArray(value) &&
    Object.prototype.toString.call(value) === "[object Object]"
  );
};

export const deepEqual = (a, b) => {
  if (a === b) return true;

  if (a == null || b == null) return a === b;

  if (typeof a !== typeof b) return false;

  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((item, index) => deepEqual(item, b[index]));
  }

  if (isPlainObject(a) && isPlainObject(b)) {
    const keysA = Object.keys(a);
    const keysB = Object.keys(b);

    if (keysA.length !== keysB.length) return false;

    return keysA.every(
      (key) => keysB.includes(key) && deepEqual(a[key], b[key])
    );
  }

  return false;
};

export const diffStates = (previousState, currentState) => {
  const diff = {
    added: {},
    removed: {},
    changed: {},
    unchanged: {},
  };

  if (!previousState && !currentState) {
    return diff;
  }

  if (!previousState) {
    diff.added = { ...currentState };
    return diff;
  }

  if (!currentState) {
    diff.removed = { ...previousState };
    return diff;
  }

  const prevKeys = Object.keys(previousState);
  const currKeys = Object.keys(currentState);
  const allKeys = new Set([...prevKeys, ...currKeys]);

  allKeys.forEach((key) => {
    const inPrev = key in previousState;
    const inCurr = key in currentState;

    if (!inPrev && inCurr) {
      diff.added[key] = currentState[key];
    } else if (inPrev && !inCurr) {
      diff.removed[key] = previousState[key];
    } else {
      const prevValue = previousState[key];
      const currValue = currentState[key];

      if (deepEqual(prevValue, currValue)) {
        diff.unchanged[key] = currValue;
      } else {
        diff.changed[key] = {
          from: prevValue,
          to: currValue,
        };
      }
    }
  });

  return diff;
};

export const formatDiff = (diff) => {
  const lines = [];

  Object.keys(diff.added).forEach((key) => {
    lines.push(`+ ${key}: ${JSON.stringify(diff.added[key])}`);
  });

  Object.keys(diff.removed).forEach((key) => {
    lines.push(`- ${key}: ${JSON.stringify(diff.removed[key])}`);
  });

  Object.keys(diff.changed).forEach((key) => {
    const { from, to } = diff.changed[key];
    lines.push(`~ ${key}: ${JSON.stringify(from)} → ${JSON.stringify(to)}`);
  });

  return lines.length > 0 ? lines.join("\n") : "No changes";
};

export const hasChanges = (diff) => {
  return (
    Object.keys(diff.added).length > 0 ||
    Object.keys(diff.removed).length > 0 ||
    Object.keys(diff.changed).length > 0
  );
};
