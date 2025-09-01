import { useState, useEffect } from "react";

const WorkoutForm = ({ onSave, editingItem }) => {
  const [movement, setMovement] = useState("");
  const [rounds, setRounds] = useState("");
  const [repetitions, setRepetitions] = useState("");
  const [weekday, setWeekday] = useState("");
  const [warning, setWarning] = useState("");

  useEffect(() => {
    if (editingItem) {
      setMovement(editingItem.movement);
      setRounds(editingItem.rounds);
      setRepetitions(editingItem.repetitions);
      setWeekday(editingItem.weekday);
    }
  }, [editingItem]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!movement || rounds < 1 || repetitions < 1 || !weekday) {
      setWarning("All fields are required and rounds/reps must be greater than 0");
      return;
    }
    onSave({ movement, rounds, repetitions, weekday });
    clearForm();
  };

  const clearForm = () => {
    setMovement("");
    setRounds("");
    setRepetitions("");
    setWeekday("");
    setWarning("");
  };

  return (
    <form onSubmit={handleSubmit}>
      {warning && <p style={{ color: "red" }}>{warning}</p>}

      <input 
        type="text" 
        placeholder="Exercise name" 
        value={movement} 
        onChange={(e) => setMovement(e.target.value)} 
      />

      <input 
        type="number" 
        placeholder="Rounds" 
        value={rounds} 
        onChange={(e) => setRounds(e.target.value)} 
      />

      <input 
        type="number" 
        placeholder="Reps" 
        value={repetitions} 
        onChange={(e) => setRepetitions(e.target.value)} 
      />

      <input 
        type="text" 
        placeholder="Weekday" 
        value={weekday} 
        onChange={(e) => setWeekday(e.target.value)} 
      />

      <button type="submit">{editingItem ? "Update" : "Add"}</button>
      <button type="button" onClick={clearForm}>Clear</button>
    </form>
  );
};

export default WorkoutForm;
