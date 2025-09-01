import { useState } from "react";
import WorkoutForm from "./components/WorkoutForm";
import WorkoutList from "./components/WorkoutList";

function App() {
  const [workouts, setWorkouts] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(null);

  const handleSave = (workout) => {
    if (currentIndex !== null) {
      const copy = [...workouts];
      copy[currentIndex] = workout;
      setWorkouts(copy);
      setCurrentIndex(null);
    } else {
      setWorkouts([...workouts, workout]);
    }
  };

  const handleDelete = (index) => {
    setWorkouts(workouts.filter((_, i) => i !== index));
    if (currentIndex === index) setCurrentIndex(null);
  };

  const handleEdit = (index) => {
    setCurrentIndex(index);
  };

  return (
    <div className="App">
      <h1>Workout Planner</h1>
      <WorkoutForm 
        onSave={handleSave} 
        editingItem={currentIndex !== null ? workouts[currentIndex] : null} 
      />
      <WorkoutList 
        items={workouts} 
        onRemove={handleDelete} 
        onEdit={handleEdit} 
      />
      <p>Total workouts: {workouts.length}</p>
    </div>
  );
}

export default App;
