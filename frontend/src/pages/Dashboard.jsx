import React, { useEffect, useState } from 'react';
import AppBar from '../components/AppBar';
import Balance from '../components/Balance';
import Users from '../components/Users';
import api from '../api';
import Button from '../components/Button';

const Dashboard = () => {
  const [firstName, setFirstName] = useState('');
  const [balance, setBalance] = useState(0);

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('token');
      const res = await api.get('/user/profile', {
        headers: { Authorization: `Bearer ${token}` },
      });
      const balanceRes = await api.get('/account/balance', {
        headers: { Authorization: `Bearer ${token}` },
      });

      setFirstName(res.data.firstName);
      setBalance(balanceRes.data.balance);
    };
    fetchProfile();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Navbar */}
      <AppBar firstName={firstName} />

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-8 mt-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Users */}
          <Users />

          {/* Balance + Button */}
          <div className="bg-surface rounded-2xl shadow-sm p-6 flex flex-col justify-between">
            <Balance value={balance} />
            <Button variant='secondary'>Add Funds</Button>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
