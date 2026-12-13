function PetForm({
  petName,
  setPetName,
  petId,
  setPetId,
  category,
  setCategory,
  status,
  setStatus,
  description,
  setDescription,
  handleSubmit,
  handleReset,
}) {
  return (
    <div>
      <h2>Pet Registration Form</h2>

      <input
        type="text"
        placeholder="Pet Name"
        value={petName}
        onChange={(e) => setPetName(e.target.value)}
      />

      <br /><br />

      <input
        type="text"
        placeholder="Pet ID"
        value={petId}
        onChange={(e) => setPetId(e.target.value)}
      />

      <br /><br />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="">Select Category</option>
        <option>Dog</option>
        <option>Cat</option>
        <option>Rabbit</option>
        <option>Bird</option>
        <option>Hamster</option>
      </select>

      <br /><br />

      <label>
        <input
          type="radio"
          value="Available"
          checked={status === "Available"}
          onChange={(e) => setStatus(e.target.value)}
        />
        Available
      </label>

      <label style={{ marginLeft: "20px" }}>
        <input
          type="radio"
          value="Adopted"
          checked={status === "Adopted"}
          onChange={(e) => setStatus(e.target.value)}
        />
        Adopted
      </label>

      <br /><br />

      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <br /><br />

      <button onClick={handleSubmit}>Submit</button>

      <button
        onClick={handleReset}
        style={{ marginLeft: "10px" }}
      >
        Reset
      </button>
    </div>
  );
}

export default PetForm;