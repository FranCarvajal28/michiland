function BackButton({ onClick, label = "Volver" }) {
  return (
    <button className="back-button" type="button" onClick={onClick}>
      {label}
    </button>
  );
}

export default BackButton;
