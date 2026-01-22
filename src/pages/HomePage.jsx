import { useNavigate } from 'react-router-dom';

function HomePage({ onLogout }) {
    const navigate = useNavigate();
    const handleLogout = () => {
        onLogout();
        navigate('/login');
    };

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-4">Welcome Home!</h1>
        <p className="text-gray-600 mb-4">You're now logged in.</p>
        <button 
          onClick={handleLogout}
          className="bg-red-500 text-white px-6 py-2 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default HomePage