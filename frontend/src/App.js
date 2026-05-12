import LeadList from "./components/LeadList";

function App() {
  return (
    <div
      style={{
        backgroundColor: "#8B5CF6",
        minHeight: "100vh",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <div
        style={{
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <h1
          style={{
            textAlign: "center",
            color: "#1F2937",
            marginBottom: "30px",
            fontSize: "28px",
            fontWeight: "bold",
          }}
        >
          Mini CRM
        </h1>

        <LeadList />
      </div>
    </div>
  );
}

export default App;