import React, { useState } from "react";
import Task from "../Task/Task";
import { Link } from "react-router";
import { useLoaderData } from "react-router";

const PostTask = () => {
  const initialTasks = useLoaderData();
  const [tasks, setTasks] = useState(initialTasks);
  return (
    <div className="text-center min-h-screen dark:bg-gray-900 dark:text-white  bg-gray-200  mt-10">
      {tasks && tasks.length > 0 ? (
        <div className="grid grid-cols-1 px-5 md:grid-cols-2 gap-6">
          {tasks.map((task) => (
            <Task
              tasks={tasks}
              setTasks={setTasks}
              key={task._id}
              task={task}
            ></Task>
          ))}
        </div>
      ) : (
        <>
          <h1 className="text-2xl font-bold">
            You have not posted any tasks yet. Start by adding a new task!
          </h1>
          <Link to="/addTask">
            <button className="btn border-1 border-black my-5 rounded-full">
              Add Task
            </button>
          </Link>
        </>
      )}
    </div>
  );
};

export default PostTask;
