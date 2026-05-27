// // TASK MANAGER


// import React, { useState } from "react";

// import { configureStore, createSlice } from "@reduxjs/toolkit";
// import { Provider, useDispatch, useSelector } from "react-redux";

// const taskSlice = createSlice({
//   name: "tasks",

//   initialState: {
//     taskList: [],
//   },

//   reducers: {
//     addTask: (state, action) => {
//       state.taskList.push(action.payload);
//     },

//     deleteTask: (state, action) => {
//       state.taskList.splice(action.payload, 1);
//     },
//   },
// });

// const { addTask, deleteTask } = taskSlice.actions;

// const store = configureStore({
//   reducer: {
//     tasks: taskSlice.reducer,
//   },
// });

// function TaskApp() {
//   const [task, setTask] = useState("");

//   const dispatch = useDispatch();

//   const tasks = useSelector((state) => state.tasks.taskList);

//   const handleAddTask = () => {
//     if (task.trim() === "") {
//       alert("Task cannot be empty!");
//       return;
//     }

//     dispatch(addTask(task));

//     setTask("");
//   };

//   return (
//     <div>
//       <h1>Redux Task Manager</h1>

//       <input
//         type="text"
//         placeholder="Enter a task"
//         value={task}
//         onChange={(e) => setTask(e.target.value)}
//       />

//       <button onClick={handleAddTask}>Add Task</button>

//       {tasks.map((task, index) => (
//         <div key={index}>
//           <p>{task}</p>

//           <button onClick={() => dispatch(deleteTask(index))}>
//             Delete
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// }

// export default function App() {
//   return (
//     <Provider store={store}>
//       <TaskApp />
//     </Provider>
//   );
// }

// WEATHER APP

// import { useState } from "react";

// function App() {
//   const [city, setCity] = useState("");
//   const [weather, setWeather] = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const API_KEY = "d04c14b0833a16e7f06c80315e86d11e";

//   const getWeather = async () => {
//     if (city.trim() === "") {
//       return;
//     }

//     setLoading(true);
//     setError("");
//     setWeather(null);

//     try {
//       const response = await fetch(
//         `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
//       );

//       if (!response.ok) {
//         throw new Error("City not found");
//       }

//       const data = await response.json();

//       setWeather(data);
//     } catch (err) {
//       setError("City not found");
//     }

//     setLoading(false);
//   };

//   return (
//     <div>
//       <h1>Weather App</h1>

//       <input
//         type="text"
//         placeholder="Enter city name"
//         value={city}
//         onChange={(e) => setCity(e.target.value)}
//       />

//       <button onClick={getWeather}>Get Weather</button>

//       {loading && <p>Loading...</p>}

//       {error && <p>{error}</p>}

//       {weather && (
//         <div>
//           <h2>{weather.name}</h2>
//           <p>Temperature: {weather.main.temp}°C</p>
//           <p>Condition: {weather.weather[0].main}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// export default App;

// SIMPLE USER DIRECTORY

import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users.");
        }

        const data = await response.json();

        setUsers(data.slice(0, 5));
      } catch (err) {
        setError("Failed to fetch users.");
      }

      setLoading(false);
    };

    fetchUsers();
  }, []);

  return (
    <div>
      <h1>Users List</h1>

      {loading && <p>Loading users...</p>}

      {error && <p>{error}</p>}

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <p>Email: {user.email}</p>
          <p>Company: {user.company.name}</p>
        </div>
      ))}
    </div>
  );
}

export default App;

// HOW TO STYLE

// CREATE src/App.css
// IMPORT import "./App.css"; 
