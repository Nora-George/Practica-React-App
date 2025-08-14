import { useState, useEffect } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => response.json())
      .then((data) => setUsers(data))
      .catch((error) => console.error("Error fetching data: ", error));
  }, []);

  return (
    <div className="bg-white min-h-screen w-screen p-0 m-0 text-white">
      <h1 className="text-3xl font-bold mb-6 text-black text-center">Lista de Usuarios</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 w-full">
        {users.map((user) => (
          <div
            key={user.id}
            className="p-6 bg-gray-900 rounded-lg shadow-md hover:shadow-lg transition-shadow w-full"
          >
            <h2 className="text-lg font-semibold">{user.name}</h2>
            <p className="text-gray-300">{user.email}</p>
            <p className="text-gray-400">{user.phone}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;
