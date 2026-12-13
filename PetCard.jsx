function PetCard({
  petName,
  petId,
  category,
  status,
  description,
}) {
  return (
    <div className="pet-card">
      <h2>🐾 Pet Adoption Card</h2>

      <p><strong>Pet Name:</strong> {petName}</p>

      <p><strong>Pet ID:</strong> {petId}</p>

      <p><strong>Category:</strong> {category}</p>

      <p>
        <strong>Status:</strong>{" "}
        <span
          style={{
            color: status === "Available" ? "green" : "red",
            fontWeight: "bold",
          }}
        >
          {status}
        </span>
      </p>

      <p><strong>Description:</strong> {description}</p>
    </div>
  );
}

export default PetCard;