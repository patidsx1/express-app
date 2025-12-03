
import { useSelector } from "react-redux";
import Navbar from "../../components/Navbar";

const Dashboard = () => {
  const {user }= useSelector((state) => state.auth);

  return (
    <div style={{ padding: 20 }}>
      <Navbar />
      <h1>Welcome to Dashboard</h1>
      {user && (
        <p>
          Hello, <strong>{user.name}</strong>! Your role is <strong>{user.role}</strong>.
        </p>
      )}
      <p>This is your main dashboard. Navigate to Users to manage users.</p>
    </div>
  );
};

export default Dashboard;
