import Profile from "./components/Profile";
import users from './data/users.json';
function App() {
  const user = users[0];

  return (
    <div style={{ padding: 20 }}>
      {user ? (
        <Profile user={user} />
      ) : (
        <Typography variant="h6" sx={{ textAlign: 'center', mt: 4 }}>
          Aucun utilisateur disponible
        </Typography>
      )}
    </div>
  );
}

export default App;
