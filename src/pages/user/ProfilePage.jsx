import { useEffect, useState } from 'react';
import { getUserProfile } from '../../api/userApi.js';
import '../../styles/components/forms.css';

function ProfilePage() {
  const [profile, setProfile] = useState({});

  useEffect(() => {
    getUserProfile().then((data) => setProfile(data.profile));
  }, []);

  return (
    <div className="fade-in">
      <h2>My Profile</h2>
      <p>Name: {profile.name}</p>
      <p>Email: {profile.email}</p>
    </div>
  );
}

export default ProfilePage;