import React from 'react';
import { Link, useLoaderData } from 'react-router';

const PostTask = () => {
    const tasks=useLoaderData();
    console.log(tasks);
    return (
        <div className='text-center min-h-screen  bg-gray-200 flex flex-col mt-10 items-center justify-center'>
            <h1 className='text-2xl font-bold'>You have not posted any tasks yet. Start by adding a new task!</h1>
            <Link to='/addTask'>
            <button className='btn border-1 border-black my-5 rounded-full'>Add Task</button>
            </Link>
        </div>
    );
};

export default PostTask;