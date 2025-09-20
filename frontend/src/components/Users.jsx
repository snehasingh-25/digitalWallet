import React, { useEffect, useState } from "react";
import Button from "./Button";
import api from "../api";
import { useNavigate } from "react-router-dom";

const Users = () => {
  const [users, setUsers] = useState([]);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get(`/user/bulk?filter=${filter}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data.user);
      } catch (err) {
        console.error("Error fetching users:", err);
      }
    };

    fetchUsers();
  }, [filter]);

  return (
    <div className="bg-surface rounded-2xl shadow-sm p-6">
      <h2 className="text-lg font-semibold text-primary mb-4">Send Money</h2>

      <input
        onChange={(e) => setFilter(e.target.value)}
        type="text"
        placeholder="Search users..."
        className="w-full mb-4 px-4 py-2 border border-onahau-900 rounded-xl 
                   focus:outline-none focus:ring-2 focus:ring-onahau-300 
                   text-base font-normal text-primary placeholder-secondary"
      />

      <div className="space-y-3 max-h-72 overflow-y-auto">
        {users.length > 0 ? (
          users.map((user) => <User key={user._id} user={user} />)
        ) : (
          <p className="text-center text-secondary text-sm font-normal">No users found</p>
        )}
      </div>
    </div>
  );
};

function User({ user }) {
  const navigate = useNavigate();

  return (
    <div
      className="flex justify-between items-center p-3 rounded-xl 
                 hover:bg-onahau-50 transition"
    >
      <div className="flex items-center">
        <div
          className="rounded-full h-10 w-10 bg-onahau-800 flex justify-center items-center 
                     mr-3 text-sm font-semibold text-white"
        >
          {user.firstName ? user.firstName[0].toUpperCase() : "?"}
        </div>
        <div>
          <div className="text-base font-bold text-primary">
            {user.firstName} {user.lastName}
          </div>
          <div className="text-sm font-normal text-secondary">{user.email}</div>
        </div>
      </div>

      <Button
        variant="secondary"
        onClick={() =>
          navigate(`/send?id=${user._id}&name=${user.firstName}`)
        }
        size="sm"
      >
        Send
      </Button>
    </div>
  );
}

export default Users;
