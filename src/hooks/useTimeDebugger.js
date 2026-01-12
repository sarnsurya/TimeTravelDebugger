import { useState, useEffect, useRef, useMemo } from "react";
import {
  EventSourcingEngine,
  PlaybackController,
  counterReducer,
  getInitialState,
  diffStates,
} from "../core";

export const useTimeDebugger = () => {
  const engineRef = useRef(null);

  if (!engineRef.current) {
    engineRef.current = new EventSourcingEngine(
      counterReducer,
      getInitialState()
    );
  }

  const engine = engineRef.current;

  const playbackRef = useRef(null);

  if (!playbackRef.current) {
    playbackRef.current = new PlaybackController(engine);
  }

  const playback = playbackRef.current;

  const [, forceUpdate] = useState({});

  useEffect(() => {
    const unsubscribeEngine = engine.subscribe(() => {
      forceUpdate({});
    });

    const unsubscribePlayback = playback.subscribe(() => {
      forceUpdate({});
    });

    return () => {
      unsubscribeEngine();
      unsubscribePlayback();
      playback.destroy();
    };
  }, [engine, playback]);

  const stateDiff = useMemo(() => {
    const currentNode = engine.getCurrentNode();

    if (!currentNode.parent) {
      return null;
    }

    const previousState = currentNode.parent.state;
    const currentState = currentNode.state;

    return diffStates(previousState, currentState);
  }, [engine.getCurrentNode()]);

  return {
    state: engine.getCurrentState(),

    currentNode: engine.getCurrentNode(),

    timeline: engine.getTimeline(),

    allNodes: engine.getAllNodes(),

    eventHistory: engine.getEventHistory(),

    stateDiff,

    dispatch: (event) => engine.dispatchEvent(event),
    goBack: () => engine.goBack(),
    goForward: () => engine.goForward(),
    jumpToNode: (nodeId) => engine.jumpToNode(nodeId),

    validateCurrentNode: () => engine.validateNode(engine.getCurrentNode()),

    playback: {
      play: () => playback.play(),
      pause: () => playback.pause(),
      setSpeed: (speed) => playback.setSpeed(speed),
      isPlaying: playback.isPlaying,
      speed: playback.speed,
      canPlay: playback.canPlay(),
      isAtBranchPoint: playback.isAtBranchPoint(),
      isAtEnd: playback.isAtEnd(),
    },

    canGoBack: !!engine.getCurrentNode().parent,
    canGoForward: engine.getCurrentNode().children.length > 0,
  };
};
