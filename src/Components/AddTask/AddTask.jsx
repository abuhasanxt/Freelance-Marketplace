import React from "react";

const AddTask = () => {
  return (
    <div className="min-h-screen bg-gray-200 mt-10 flex items-center justify-center">
      <div className="bg-white p-8 rounded-2xl shadow-xl w-full max-w-xl">
        <h2 className="text-2xl font-bold text-center mb-6">Add a New Task</h2>
        <form className="space-y-4 fieldset text-xl">
          <label className="label">Task Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter task title"
            className="w-full border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            required
          />

          <label className="label">Category</label>
          <select
            name="category"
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
          <label className="label">Description</label>
          <textarea
            name="description"
            placeholder="Briefly describe what needs to be done"
            className="w-full border border-gray-300 rounded-2xl px-4 py-3 focus:outline-none"
            rows="4"
            required
          />

          <div className="flex gap-4">
            <input
              type="date"
              name="deadline"
              className="w-1/2 border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
              required
            />
            <input
              type="number"
              name="budget"
              placeholder="e.g. 100"
              className="w-1/2 border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
              required
            />
          </div>

          <div className="flex gap-4">
            <input
              type="text"
              name="name"
              placeholder="Your name"
              className="w-1/2 border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            />
            <input
              type="email"
              name="email"
             placeholder="Your email"
              className="w-1/2 border border-gray-300 rounded-full px-4 py-2 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-black text-white rounded-full py-2 mt-4 hover:bg-gray-800"
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
};

export default AddTask;
