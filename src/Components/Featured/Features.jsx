import React, { Suspense } from "react";
import Feature from "../Feature/Feature";

const Features = ({ data }) => {
  return (
    <div>
      <h2 className="text-2xl font-bold text-center my-5">Featured Tasks</h2>

      <Suspense
        fallback={<span className="loading loading-bars loading-xl"></span>}
      >
        <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {data.map((singleFeature) => (
            <Feature
              key={singleFeature.id}
              singleFeature={singleFeature}
            ></Feature>
          ))}
        </div>
      </Suspense>
    </div>
  );
};

export default Features;
