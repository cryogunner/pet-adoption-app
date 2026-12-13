import { useState } from "react";
import PetForm from "./components/PetForm";
import PetCard from "./components/PetCard";

function App() {
  // Form states
  const [petName, setPetName] = useState("");
  const [petId, setPetId] = useState("");
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [description, setDescription] = useState("");

  // Show card only after submit
  const [showCard, setShowCard] = useState(false);

  const handleSubmit = () => {
    setShowCard(true);
  };

  const handleReset = () => {
    setPetName("");
    setPetId("");
    setCategory("");
    setStatus("");
    setDescription("");
    setShowCard(false);
  };

  return (
    <div>
      <h1>🐾 Pet Adoption System</h1>

      <PetForm
        petName={petName}
        setPetName={setPetName}
        petId={petId}
        setPetId={setPetId}
        category={category}
        setCategory={setCategory}
        status={status}
        setStatus={setStatus}
        description={description}
        setDescription={setDescription}
        handleSubmit={handleSubmit}
        handleReset={handleReset}
      />

      {showCard && (
        <PetCard
          petName={petName}
          petId={petId}
          category={category}
          status={status}
          description={description}
        />
      )}
    </div>
  );
}

export default App;