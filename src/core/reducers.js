import { produce } from "immer";

export const counterReducer = produce((draft, event) => {
  switch (event.type) {
    case "INCREMENT":
      draft.count += 1;
      break;
    case "DECREMENT":
      draft.count -= 1;
      break;
    case "SET":
      draft.count = event.payload;
      break;
    default:
      break;
  }
});

export const getInitialState = () => ({
  count: 0,
});
