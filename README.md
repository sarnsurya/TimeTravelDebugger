# ⏰ Time Travel Debugger

A powerful **event sourcing** and **time-travel debugging** system built with React that allows you to navigate through your application's state history, create branching timelines, and replay events with full determinism.

## 🎯 What is This Project?

The Time Travel Debugger is an interactive visualization tool that demonstrates advanced state management concepts through event sourcing. It allows developers to:

- **Travel backward and forward** through application state changes
- **Create branching timelines** by dispatching actions from past states
- **Visualize state evolution** in both 2D tree and 3D graph formats
- **Replay and validate** state transitions to ensure deterministic behavior
- **Inspect state differences** between timeline nodes
- **Automate playback** of event sequences at different speeds

Think of it as a "Git for application state" - every action creates a commit, you can checkout any point in history, and branching creates alternate timelines.

## 🚀 Key Features

### 🔄 Event Sourcing Architecture
- **Immutable State**: State is never mutated directly; it's always derived by replaying events
- **Append-Only Event Log**: All events are stored in a tree structure, never deleted
- **Pure Reducers**: All state transitions are deterministic and side-effect free
- **Full Auditability**: Complete history of every state change with timestamps

### 🌳 Branching Timelines
- Dispatch actions from any point in history to create alternate timelines
- Multiple branches can coexist, representing different "what-if" scenarios
- Navigate between branches seamlessly
- Visual representation of timeline splits and merges

### 🎮 Interactive Controls
- **Time Navigation**: Step backward/forward through state history
- **Jump to Node**: Click any event in the timeline to instantly navigate to that state
- **Playback Mode**: Automatically replay event sequences at 1x, 5x, or 10x speed
- **State Validation**: Verify that replaying events produces identical states

### 📊 Dual Visualization Modes
- **2D Tree View**: Hierarchical representation of timeline branches
- **3D Graph View**: Interactive 3D visualization using Three.js and React Three Fiber
- Toggle between views with a single click

### 🔍 Developer Tools
- **Event Logger**: Complete list of all events with metadata
- **State Inspector**: View current state and diffs from previous state
- **Replay Validator**: Ensure deterministic state reconstruction
- **Diff Engine**: Highlight exactly what changed between states

## 🛠️ Technology Stack

### Frontend Framework
- **React 19.2.0** - UI library with latest features
- **Vite 7.2.4** - Lightning-fast build tool and dev server

### 3D Visualization
- **Three.js 0.182.0** - WebGL 3D graphics library
- **@react-three/fiber 9.5.0** - React renderer for Three.js
- **@react-three/drei 10.7.7** - Useful helpers for React Three Fiber

### State Management
- **Immer 11.1.3** - Immutable state updates with mutable syntax
- **Custom Event Sourcing Engine** - Framework-agnostic core logic

### Styling
- **Tailwind CSS 4.1.18** - Utility-first CSS framework
- **PostCSS 8.5.6** - CSS transformation tool

### Development Tools
- **ESLint 9.39.1** - Code linting and quality
- **TypeScript Types** - Type definitions for better DX

### Utilities
- **UUID 13.0.0** - Unique identifier generation for timeline nodes

## 📁 Project Architecture

```
time-travel-debugger/
├── src/
│   ├── core/                      # Framework-agnostic core logic
│   │   ├── EventSourcingEngine.js # Main engine for event sourcing
│   │   ├── PlaybackController.js  # Automated playback system
│   │   ├── TimelineNode.js        # Tree node data structure
│   │   ├── diffEngine.js          # State comparison utilities
│   │   ├── layoutEngine.js        # Timeline layout algorithms
│   │   ├── reducers.js            # Pure state reducers
│   │   └── index.js               # Core exports
│   │
│   ├── components/                # React UI components
│   │   ├── Counter.jsx            # Demo counter with actions
│   │   ├── TimeControls.jsx       # Back/forward navigation
│   │   ├── PlaybackControls.jsx   # Play/pause/speed controls
│   │   ├── EventLogger.jsx        # Event history display
│   │   ├── StateInspector.jsx     # State viewer with diffs
│   │   ├── ReplayValidator.jsx    # State validation tool
│   │   ├── TimelineTree.jsx       # 2D timeline visualization
│   │   └── three/                 # 3D visualization components
│   │       ├── Timeline3D.jsx     # 3D scene container
│   │       ├── TimelineGraph.jsx  # 3D graph logic
│   │       ├── TimelineNode.jsx   # 3D node rendering
│   │       └── TimelineEdge.jsx   # 3D edge rendering
│   │
│   ├── hooks/                     # Custom React hooks
│   │   └── useTimeDebugger.js     # Main hook for time travel
│   │
│   ├── App.jsx                    # Main application component
│   ├── main.jsx                   # Application entry point
│   └── index.css                  # Global styles
│
├── public/                        # Static assets
├── index.html                     # HTML template
├── vite.config.js                 # Vite configuration
├── tailwind.config.js             # Tailwind configuration
├── eslint.config.js               # ESLint configuration
└── package.json                   # Dependencies and scripts
```

## 🏗️ How It Works

### 1. Event Sourcing Engine
The core `EventSourcingEngine` class implements the event sourcing pattern:

```javascript
// Every action creates a new immutable node
dispatchEvent(event) {
  const newState = this.reducer(this.currentNode.state, event);
  const newNode = new TimelineNode(event, this.currentNode, newState);
  this.currentNode = newNode;
}
```

### 2. Timeline Tree Structure
Events are stored in a tree where:
- Each node contains: `event`, `state`, `parent`, `children[]`, `timestamp`, `id`
- Root node represents initial state
- Branches occur when dispatching from non-leaf nodes

### 3. State Reconstruction
State at any node can be rebuilt by replaying events from root:

```javascript
rebuildState(targetNode) {
  const events = targetNode.getEventHistory();
  let state = this.initialState;
  for (const event of events) {
    state = this.reducer(state, event);
  }
  return state;
}
```

### 4. Branching Logic
When you dispatch an action from a past state:
- A new child node is added to that historical node
- This creates an alternate timeline branch
- Both branches coexist independently

### 5. Playback System
The `PlaybackController` automates timeline traversal:
- Plays forward through linear sequences
- Pauses at branch points (multiple children)
- Supports variable speed (1x, 5x, 10x)

## 🎯 Use Cases

### For Developers
- **Debugging Complex State**: Step through state changes to find bugs
- **Understanding Data Flow**: Visualize how actions transform state
- **Testing Reducers**: Validate that state transitions are deterministic
- **Learning Event Sourcing**: Interactive demonstration of the pattern

### For Teams
- **Code Reviews**: Show exact state changes for each feature
- **Documentation**: Visual representation of application behavior
- **Training**: Teach state management concepts interactively

### For Applications
- **Undo/Redo**: Implement multi-level undo with branching
- **Audit Logs**: Complete history of all state changes
- **Time-Travel Debugging**: Debug production issues by replaying events
- **A/B Testing**: Create branches to test different scenarios

## 🚦 Getting Started

### Prerequisites
- Node.js 16+ (recommended: 18 or 20)
- pnpm (or npm/yarn)

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd time-travel-debugger

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build

# Preview production build
pnpm preview

# Run linter
pnpm lint
```

### Development Server
The app will be available at `http://localhost:5173` (default Vite port)

## 🎮 How to Use

### Basic Navigation
1. **Dispatch Actions**: Click increment/decrement buttons to create events
2. **Go Back**: Click "⏮ Go Back" to travel to previous state
3. **Go Forward**: Click "⏭ Go Forward" to move to next state
4. **Jump to Node**: Click any event in the timeline to jump directly

### Creating Branches
1. Navigate to any past state using "Go Back"
2. Dispatch a new action (e.g., increment)
3. A new branch is created from that point
4. The timeline tree shows the split

### Playback Mode
1. Click "▶️ Play" to auto-advance through timeline
2. Use speed buttons (1x, 5x, 10x) to control playback speed
3. Playback pauses at branch points or timeline end

### Visualization Modes
- Click "🎮 3D View" for interactive 3D graph
- Click "📊 2D View" for hierarchical tree layout
- In 3D mode: drag to rotate, scroll to zoom

### State Inspection
- **State Inspector**: Shows current state and what changed
- **Event Logger**: Lists all events with timestamps
- **Replay Validator**: Verifies state can be reconstructed

## 🧪 Core Principles

### 1. Immutability
```javascript
// ❌ Never mutate state
state.count++;

// ✅ Always create new state
return { ...state, count: state.count + 1 };
```

### 2. Pure Reducers
```javascript
// Reducer must be pure: same input → same output
function counterReducer(state, event) {
  switch (event.type) {
    case 'INCREMENT':
      return { ...state, count: state.count + 1 };
    case 'DECREMENT':
      return { ...state, count: state.count - 1 };
    default:
      return state;
  }
}
```

### 3. Event Sourcing
- State is derived from events, not stored directly
- Events are the source of truth
- State can always be reconstructed by replaying events

### 4. Framework Agnostic Core
- Core logic in `src/core/` has zero React dependencies
- Can be used with Vue, Angular, Svelte, or vanilla JS
- React is only used for UI layer

## 🔧 Configuration

### Vite Configuration
The project uses Vite with React plugin for fast HMR (Hot Module Replacement).

### Tailwind CSS
Configured with PostCSS for utility-first styling with custom design tokens.

### ESLint
Configured with React-specific rules and hooks validation.

## 📈 Performance Considerations

- **Structural Sharing**: Immer ensures efficient memory usage
- **Lazy Rendering**: Only visible timeline nodes are rendered
- **Memoization**: State diffs are computed only when needed
- **3D Optimization**: Three.js instances are reused and pooled

## 🤝 Contributing

This is a demonstration project showcasing event sourcing and time-travel debugging concepts. Feel free to:
- Fork and experiment with different reducers
- Add new visualization modes
- Implement additional debugging tools
- Extend the core engine with new features

## 📝 License

This project is open source and available for educational purposes.

## 🎓 Learning Resources

### Event Sourcing
- [Martin Fowler - Event Sourcing](https://martinfowler.com/eaaDev/EventSourcing.html)
- [CQRS and Event Sourcing](https://docs.microsoft.com/en-us/azure/architecture/patterns/event-sourcing)

### Time Travel Debugging
- [Redux DevTools](https://github.com/reduxjs/redux-devtools)
- [Elm Time Travel Debugger](https://elm-lang.org/news/time-travel-made-easy)

### React Three Fiber
- [Official Documentation](https://docs.pmnd.rs/react-three-fiber)
- [Three.js Fundamentals](https://threejs.org/manual/)

## 🙏 Acknowledgments

Built with inspiration from:
- Redux DevTools time-travel debugging
- Elm's architecture and time-travel debugger
- Event sourcing patterns from domain-driven design
- Git's branching model for version control

---

**Made with ⚛️ React + ⚡ Vite + 🎮 Three.js**
