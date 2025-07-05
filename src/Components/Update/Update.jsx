import React from "react";
import { useLoaderData, useNavigate } from "react-router";
import Swal from "sweetalert2";

const Update = () => {
  const navigate = useNavigate();
  const { name, photo, title, category, deadline, budget, email, _id } =
    useLoaderData();

  const handleUpdateTask = (e) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData(form);
    const updatedTask = Object.fromEntries(formData.entries());
    console.log(updatedTask);
    // sent updated task  to the database
    fetch(`https://cat-free-graphs.vercel.app/addTask/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedTask),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.modifiedCount) {
          Swal.fire({
            position: "top-end",
            icon: "success",
            title: "task update successfully",
            showConfirmButton: false,
            timer: 1500,
          });
        }
        navigate("/myPostedTasks");
      });
  };
  return (
    <div className="min-h-screen bg-gray-200 mt-10 flex items-center justify-center dark:bg-gray-900 dark:text-white">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-xl dark:bg-gray-900 dark:text-white">
        <h2 className="text-2xl font-bold text-center mb-6">Updata a Task</h2>
        <form
          onSubmit={handleUpdateTask}
          className="space-y-4 fieldset text-xl"
        >
          <label className="label">Task Title</label>
          <input
            type="text"
            name="title"
            defaultValue={title}
            placeholder="Enter task title"
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            required
          />
          <label className="label">Photo URL </label>
          <input
            type="text"
            name="photo"
            defaultValue={photo}
            placeholder="Your Photo URL"
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            required
          />

          <label className="label">Category</label>
          <select
            name="category"
            defaultValue={category}
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            required
          >
            <option value="">Choose a category</option>
            <option value="Web Design">Web Developer</option>
            <option value="Web Design">Web Design</option>
            <option value="Graphics">Graphics</option>
            <option value="Writing">Writing</option>
            <option value="Marketing">Marketing</option>
          </select>

          <div className="flex gap-4">
            <input
              type="date"
              name="deadline"
              defaultValue={deadline}
              className="w-1/2 border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
              required
            />
            <input
              type="number"
              name="budget"
              defaultValue={budget}
              placeholder="e.g. 100"
              className="w-1/2 border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
              required
            />
          </div>

          <div className="flex gap-4">
            <input
              type="text"
              name="name"
              defaultValue={name}
              placeholder="Your name"
              className="w-1/2 border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            />
            <input
              type="email"
              name="email"
              defaultValue={email}
              placeholder="Your email"
              className="w-1/2 border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white rounded-full py-2 mt-4 hover:bg-gray-800"
          >
            Update Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default Update;
