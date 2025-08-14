import { useState, useEffect } from "react";

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState([true]);
  const [error, setError] = useState([null]);

  useEffect(() => {
    const fetchUsers = async() =>{
      try{
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        if (!response.ok) {
          throw new Error("Error al obtener los datos")
        }
        const data = await response.json()
        setUsers(data)
      } catch(error){
        setError(error)
      } finally {
        setIsLoading(false);
      }
    }
    
    fetchUsers();
  }, []);

  if (isLoading){
    return <p>Cargando...</p>
  }

  if (error){
    return <p>Error: {error}</p>
  }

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
