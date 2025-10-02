export default function Button({ title }) {
  return (
    <button 
      onClick={sold} 
      style={{ 
        padding: "8px 12px", 
        marginTop: "10px", 
        cursor: "pointer" 
      }}
    >
      Buy Now
    </button>

  );
  function sold() {
    alert("You successfully bought " + title);
  }
}