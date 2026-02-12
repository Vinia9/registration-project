import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import UserForm from "./UserForm";
import UserTable from "./UserTable";
import UserDetails from "./UserDetails";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <>
            <UserForm setUsers={setUsers} />
            {users.length > 0 && <UserTable users={users} />}
          </>
        }
      />

      <Route path="/user/:id" element={<UserDetails />} />
    </Routes>
  );
}

export default App;
