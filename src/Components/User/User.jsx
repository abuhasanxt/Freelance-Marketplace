import React from "react";

const User = ({ singleUser }) => {
  const { name, title, photo, testimonial } = singleUser;
  return (
    <div>
      <div className="card bg-base-100 w-full shadow-sm dark:bg-gray-900 dark:text-white">
   
         <figure className=" avatar rounded-full">
          <img
            src={photo}
            alt="Shoes"
            className="rounded-xl"
          />
        </figure>
     
        <div className="card-body items-center text-center">
          <h2 className="card-title">{name}</h2>
          <h3>{title}</h3>
          <p>
           {testimonial}
          </p>
          
        </div>
      </div>
    </div>
  );
};

export default User;
