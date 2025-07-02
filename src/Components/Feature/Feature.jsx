import React from "react";
import { MdUpdate } from "react-icons/md";
import { MdCategory } from "react-icons/md";
import { FaDollarSign } from "react-icons/fa";
import { Link } from "react-router";

const Feature = ({ singleFeature }) => {
  const { title, description, category, deadline, budget, id } = singleFeature;
  return (
    <div>
      <div className=" bg-base-100  shadow-sm">
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p>{description}</p>
          <p className=" card-title">
            <MdCategory /> Category: {category}
          </p>
          <p className=" card-title">
            {" "}
            <MdUpdate /> Deadline: {deadline}
          </p>
          <p className="card-title">
            <FaDollarSign /> Budget: {budget}
          </p>
          <Link to={`/details/${id}`} className="card-actions justify-end">
            <button className="btn btn-primary">Details</button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Feature;
