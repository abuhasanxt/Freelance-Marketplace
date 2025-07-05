import React, { useState } from "react";
import { useParams } from "react-router";
import data from "../../../public/brows.json";
import { MdUpdate } from "react-icons/md";
import { MdCategory } from "react-icons/md";
import { FaDollarSign } from "react-icons/fa";
import { GiHumanTarget } from "react-icons/gi";

const Details = () => {
  const { id } = useParams();
  const cardId = parseInt(id);

  const SingleCard = data.find((SingleCard) => SingleCard.id === cardId);

  const { title, description, category, deadline, budget, post, bid } =
    SingleCard;

  const [bidCount, setBidCount] = useState(bid || 0);

  const handleBid = () => {
    setBidCount(bidCount + 1);
  };
  return (
    <div>
      <div className=" bg-base-100 mt-10 shadow-sm dark:bg-gray-900 dark:text-white">
        <div className="card-body space-y-2">
          <h2 className="text-5xl font-bold text-center">{title}</h2>

          <div className="grid md:grid-cols-2 justify-around my-4">
            <div>
              <p className=" card-title">
                <MdCategory /> Category: {category}
              </p>
              <p className=" card-title">
                {" "}
                <MdUpdate /> Deadline: {deadline}
              </p>
            </div>
            <div>
              <p className="card-title">
                <FaDollarSign /> Budget: {budget}
              </p>
              <p className="card-title">
                <GiHumanTarget />
                Post By: {post}
              </p>
            </div>
          </div>

          <h3 className="text-xl font-bold text-emerald-500 -400 card-title my-10">
            You bid for <span>{bidCount}</span> opportunities
          </h3>
          <h2 className="card-title text-2xl font-bold">Task Description</h2>
          <p className="border-1 border-gray-300 py-10 px-5 text-xl">
            {description}
          </p>

          <button
            onClick={handleBid}
            className="btn btn-primary w-full rounded-full"
          >
            Place a Bid
          </button>
        </div>
      </div>
    </div>
  );
};

export default Details;
