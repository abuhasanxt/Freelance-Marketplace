import React, { Suspense } from 'react';
import User from '../User/User';

const Users = ({data}) => {
    return (
        <div>
      <h2 className="text-2xl font-bold text-center my-5">What Our Users Say</h2>

      <Suspense
        fallback={<span className="loading loading-bars loading-xl"></span>}
      >
        <div className="grid gap-5 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          {data.map((singleUser) => (
            <User
              key={singleUser.id}
              singleUser={singleUser}
            ></User>
          ))}
        </div>
      </Suspense>
    </div>
    );
};

export default Users;