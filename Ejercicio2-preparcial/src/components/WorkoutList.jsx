const WorkoutList = ({ items, onRemove, onEdit }) => {
  if (items.length === 0) return <p>No workouts planned yet.</p>;

  return (
    <ul>
      {items.map((w, idx) => (
        <li key={idx}>
          <strong>{w.movement}</strong> - {w.rounds} sets x {w.repetitions} reps - {w.weekday}
          <button onClick={() => onEdit(idx)}>Edit</button>
          <button onClick={() => onRemove(idx)}>Delete</button>
        </li>
      ))}
    </ul>
  );
};

export default WorkoutList;
