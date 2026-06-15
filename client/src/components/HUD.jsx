export default function HUD({ score }) {
  return (
    <div
      style={{
        position: "absolute",
        top: "20px",
        left: "20px",
        backgroundColor: "black",
        color: "yellow",
        padding: "10px",
        borderRadius: "10px",
        fontSize: "24px",
        fontWeight: "bold",
        zIndex: 1000,
      }}
    >
      Health: 100
      <br />
      Score: {score}
    </div>
  );
}