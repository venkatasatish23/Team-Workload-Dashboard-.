# Team Workload Dashboard

## Project Overview

The Team Workload Dashboard is a React application developed to manage and monitor employee tasks. It helps users view team members, track task completion, identify employees with heavy workloads, and manage tasks efficiently.

The application uses React, TypeScript, Redux Toolkit, Redux-Saga, and Material UI.

## Technologies Used

- React
- TypeScript
- Redux Toolkit
- Redux-Saga
- Material UI (MUI)
- MUI DataGrid
- Axios
- Vitest
- React Testing Library
- JSONPlaceholder API
- Browser localStorage

## Features

### 1. Team Overview

- Displays all team members in a DataGrid.
- Shows employee name and company.
- Displays open tasks and completed tasks.
- Calculates task completion percentage.
- Supports sorting, filtering, and pagination.

### 2. Workload Management

Employees are categorized based on their number of open tasks.

| Open Tasks | Workload | Color |
|---|---|---|
| 0–5 | Light | Green |
| 6–12 | Busy | Yellow |
| More than 12 | Overloaded | Red |

### 3. Task Management

- Add new tasks.
- Mark tasks as completed or reopen them.
- Delete tasks.
- Filter tasks using All, Open, and Done options.
- Prevent empty task titles.
- Restrict task titles to a maximum of 100 characters.

### 4. Employee Details

- Click an employee to open the details panel from the right side.
- View employee information.
- View individual employee tasks.
- View employee posts in the Messages tab.
- Click a post to view its comments.

### 5. Viewer and Editor Modes

- Editor Mode allows users to manage tasks.
- Viewer Mode disables task editing controls.
- Displays a message when editing is unavailable.

### 6. API Failure Simulation

- Provides a switch to simulate API failures.
- Displays a friendly error message when an API request fails.
- Allows users to switch back to normal operation.

### 7. Notifications

Displays notifications when:

- A task is added.
- A task status is updated.
- A task is deleted.

### 8. State Management

- Uses Redux Toolkit for centralized state management.
- Uses Redux-Saga for handling asynchronous operations.
- Uses a custom `useTodos(userId)` hook to retrieve tasks for a selected employee.
- Uses localStorage to preserve task changes across browser refreshes.

## Project Structure

```text
src/
├── components/
│   ├── Navbar.tsx
│   ├── TeamTable.tsx
│   ├── AddTask.tsx
│   ├── TaskList.tsx
│   ├── TaskItem.tsx
│   ├── TaskFilter.tsx
│   ├── EmployeeDetails.tsx
│   └── component test files
│
├── hooks/
│   └── useTodos.ts
│
├── redux/
│   ├── actions/
│   │   └── index.ts
│   ├── reducers/
│   │   ├── teamSlice.ts
│   │   └── teamSlice.test.ts
│   ├── sagas/
│   │   ├── teamSaga.ts
│   │   └── teamSaga.test.ts
│   ├── selectors/
│   │   └── teamSelectors.ts
│   ├── hooks.ts
│   └── store.ts
│
├── services/
│   └── api.ts
│
├── types/
│   └── index.ts
│
├── utils/
│   ├── storage.ts
│   ├── teamHelpers.ts
│   ├── teamHelpers.test.ts
│   ├── dateHelpers.ts
│   └── dateHelpers.test.ts
│
├── App.tsx
├── main.tsx
└── theme.ts
```

## Installation and Setup

1. Clone the repository:

   ```bash
   git clone https://github.com/venkatasatish23/Team-Workload-Dashboard-.
   ```

2. Navigate to the project directory:

   ```bash
   cd Team-Workload-DashBoard
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

## Testing

Run the test suite using:

```bash
npm test -- --run
```

## Build

Create a production build using:

```bash
npm run build
```

## API

This project uses the [JSONPlaceholder API](https://jsonplaceholder.typicode.com/) to retrieve sample users, todos, posts, and comments.

## Repository

[Team Workload Dashboard – GitHub](https://github.com/venkatasatish23/Team-Workload-Dashboard-.)

