import "./App.css";

function ProfileCard({ name, age, city }) {
  return (
    <div>
      <p>Name:{name}</p>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
}

function App() {
  return (
    <div>
      <ProfileCard name="Сергей" age={25} city="Пусан" />
    </div>
  );
}

export default App;
