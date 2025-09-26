export default function Register() {
  return (
    <div style={{ padding: "20px" }}>
      <h1>📝 Register as a Bidder</h1>
      <form method="POST" action="/api/register">
        <label>Name:</label><br />
        <input type="text" name="name" required /><br /><br />
        <label>Phone:</label><br />
        <input type="text" name="phone" required /><br /><br />
        <button type="submit">Register</button>
      </form>
    </div>
  );
}