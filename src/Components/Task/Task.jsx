import React from "react";
import { GrView } from "react-icons/gr";
import { MdDelete, MdEdit } from "react-icons/md";
import { Link } from "react-router";
import Swal from "sweetalert2";
const Task = ({ task, tasks, setTasks }) => {
  const { photo, name, title, email, category, budget, deadline, _id } = task;
  const handleDelete = (_id) => {
    console.log(_id);
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        //  start deleting the task

        fetch(`https://cat-free-graphs.vercel.app/addTask/${_id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount) {
              Swal.fire({
                title: "Deleted!",
                text: "Your file has been deleted.",
                icon: "success",
              });

              // remove the task from the state
              const remainingTasks = tasks.filter((tas) => tas._id !== _id);
              setTasks(remainingTasks);
            }
          });
      }
    });
  };
  return (
    <div className="card bg-base-100 dark:bg-gray-900 dark:text-white w-full shadow-sm my-5">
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

          <div className="flex gap-2">
            <Link to={`/taskDetail/${_id}`}>
              <button className="btn join-item text-xl">
                <GrView />
              </button>
            </Link>
            <button
              onClick={() => handleDelete(_id)}
              className="btn join-item text-xl"
            >
              <MdDelete />
            </button>
            <Link to={`/update/${_id}`}>
              <button className="btn join-item text-xl">
                <MdEdit />
              </button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Task;
