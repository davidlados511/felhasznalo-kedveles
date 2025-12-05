import Users from './components/Users.jsx';
import axios from 'axios';
import { useEffect, useState } from 'react';
import './App.css';

function App() {
  const backendUrl = "https://randomuser.me/api/?results=10";
  const [users, setUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const results = await axios.get(backendUrl);
        setUsers(results.data.results);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };

    fetchUsers();
  }, []);

  return (
    <>
      <h1>Felhasználók listája</h1>

      {users.map((user, index) => (
        <Users
          key={index}
          name={user.name}
          email={user.email}
          picture={user.picture}
        />
      ))}
    </>
  );
}

export default App;
