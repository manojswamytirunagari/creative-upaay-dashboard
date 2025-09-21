import { v4 as uuidv4 } from "uuid";

const initialState = {
  tasks: [
    {
      id: uuidv4(),
      title: "Sample Task 1",
      description: "This is a sample To Do task",
      status: "To Do",
      category: "Work",
      priority: "High",
      comments: 2,
      files: 0,
    },
    {
      id: uuidv4(),
      title: "Sample Task 2",
      description: "This is a sample In Progress task",
      status: "In Progress",
      category: "Personal",
      priority: "Medium",
      comments: 1,
      files: 1,
    },
    {
      id: uuidv4(),
      title: "Sample Task 3",
      description: "This is a sample Done task",
      status: "Done",
      category: "Urgent",
      priority: "Low",
      comments: 0,
      files: 0,
    },
  ],
  // filter object stored inside reducer
  filter: {
    priority: "All", // All, High, Medium, Low
    category: "All",
    text: "",
  },
};

export const tasksReducer = (state = initialState, action) => {
  switch (action.type) {
    case "ADD_TASK":
      return {
        ...state,
        tasks: [
          ...state.tasks,
          {
            ...action.payload,
            id: uuidv4(),
            comments: action.payload.comments ?? 0,
            files: action.payload.files ?? 0,
          },
        ],
      };

    case "MOVE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((task) =>
          task.id === action.payload.id
            ? { ...task, status: action.payload.status }
            : task
        ),
      };

    case "FILTER_TASKS":
      // action.payload is an object => partial updates allowed
      return {
        ...state,
        filter: { ...state.filter, ...action.payload },
      };

    case "DELETE_TASK":
      return {
        ...state,
        tasks: state.tasks.filter((t) => t.id !== action.payload),
      };

    case "UPDATE_TASK":
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload.id ? { ...t, ...action.payload.updates } : t
        ),
      };

    default:
      return state;
  }
};
export default tasksReducer;
