import React, { Suspense } from "react";
import data from '../../../public/feature.json'
import Brows from "../Brows/Brows";
const BrawsTask = () => {
  return (
       <div>
      <h2 className="text-4xl font-bold text-center my-5">Browse Tasks</h2>

      <Suspense
        fallback={<span className="loading loading-bars loading-xl"></span>}
      >
        <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {data.map((singleCard) => (
            <Brows
              key={singleCard.id}
              singleCard={singleCard}
            ></Brows>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default BrawsTask;
