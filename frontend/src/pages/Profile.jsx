import React, { useState, useEffect } from 'react';
import api from '../api';
import Button from '../components/Button';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
  const [profile, setProfile] = useState({ firstName: "", email: "" ,password:""});
  const [isEditing, setIsEditing] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      const res = await api.get("/user/profile", {
        headers: { Authorization: `Bearer ${token}` }
      });
      setProfile(res.data);
    };
    fetchProfile();
  }, []);

  const handleUpdate = async () => {
    const token = localStorage.getItem("token");
    await api.put("/user/profile", profile, {
      headers: { Authorization: `Bearer ${token}` }
    });
    alert("Profile updated!");
    setIsEditing(false);
  };

  return (
    <div className="bg-background min-h-screen flex items-center justify-center">
      <div className="bg-surface rounded-2xl shadow-xl px-8 py-6 w-full max-w-md text-center">
        {/* Heading */}
        <h1 className="text-2xl font-bold mb-6">Profile</h1>

        <div className="space-y-4 text-left">
          {/* First Name */}
          <div>
            <label className="block font-semibold mb-1">First Name</label>
            {isEditing ? (
              <input
                type="text"
                value={profile.firstName}
                onChange={(e) => setProfile({ ...profile, firstName: e.target.value })}
                className="border p-2 rounded w-full font-normal"
              />
            ) : (
              <p className="p-2 bg-gray-100 rounded font-normal">{profile.firstName}</p>
            )}
          </div>

          {/* Last Name */}
          <div>
            <label className="block font-semibold mb-1">Last Name</label>
            {isEditing ? (
              <input
                type="text"
                value={profile.lastName}
                onChange={(e) => setProfile({ ...profile, lastName: e.target.value })}
                className="border p-2 rounded w-full font-normal"
              />
            ) : (
              <p className="p-2 bg-gray-100 rounded font-normal">{profile.lastName}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block font-semibold mb-1">Email</label>
            {isEditing ? (
              <input
                type="email"
                value={profile.email}
                onChange={(e) => setProfile({ ...profile, email: e.target.value })}
                className="border p-2 rounded w-full font-normal"
              />
            ) : (
              <p className="p-2 bg-gray-100 rounded font-normal">{profile.email}</p>
            )}
          </div>
        </div>

        {/* Buttons */}
        <div className="mt-6 space-y-3 space-x-5">
          {isEditing ? (
            <div className="flex gap-3 justify-center">
              <Button onClick={handleUpdate}>Save</Button>
              <Button
                onClick={() => setIsEditing(false)}
                variant="secondary"
              >
                Cancel
              </Button>
            </div>
          ) : (
            <Button onClick={() => setIsEditing(true)}>Edit</Button>
          )}

          <Button
            variant="secondary"
            onClick={() => {
              localStorage.removeItem("token");
              navigate('/signin');
            }}
          >
            Log Out
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Profile;
