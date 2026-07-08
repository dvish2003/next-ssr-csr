// import React from 'react'


// const AllUsers = async() => {
//    const res = await fetch("http://localhost:3000/api/auth",
//     {
//       next:{
//         revalidate: 60
//       }
//     }
//    );
//    const users = await res.json(); 
//    console.log(users)
   
//    return (
//    <div className='grid grid-cols-3 gap-5'>
//    {
//   users.map((user) => (
//     <div key={user._id}>
//       <h1>{user.name}</h1>
//       <h1>{user.email}</h1>
//       <h1>{user.password}</h1>
//     </div>
//   ))
// }
//    </div>
//   )
// }

// export default AllUsers
