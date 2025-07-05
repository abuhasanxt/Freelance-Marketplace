import React from "react";
import { Link, useLoaderData } from "react-router";

const TaskDetails = () => {
  const { name, photo, category, email, budget, deadline, title } =
    useLoaderData();
  return (
    <div>
      <div className="text-center min-h-screen  bg-gray-200 dark:bg-gray-900 dark:text-white flex flex-col mt-10 items-center justify-center">
        <h1 className="text-2xl font-bold">Task Details</h1>

        <div className="card bg-base-100 w-full shadow-sm dark:bg-gray-900 dark:text-white my-5">
          <figure>
            <img src={photo} alt="photo" />
          </figure>
          <div
            className="flex w-full justify-around
                    "
          >
            <div className="card-body">
              <h2 className="card-title">Name: {name}</h2>
              <h2 className="card-title">Title : {title}</h2>
              <h2 className="card-title">email: {email}</h2>
              <h2 className="card-title">Category: {category}</h2>
              <h2 className="card-title">Budget : {budget}</h2>
              <h2 className="card-title">Deadline: {deadline}</h2>
            </div>
          </div>
        </div>
        <Link className="text-green-300 justify-start" to="/myPostedTasks">
          {" "}
          <a className="btn"> back to Posted task</a>
        </Link>
      </div>
    </div>
  );
};

export default TaskDetails;
