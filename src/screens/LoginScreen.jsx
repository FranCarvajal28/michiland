import { useState } from "react";

function LoginScreen({ onLogin }) {
  const [pin, setPin] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onLogin(pin);
  }

  return (
    <main className="screen login-screen">
      <form className="panel login-panel" onSubmit={handleSubmit}>
        <p className="eyebrow">Bienvenido a</p>
        <h1>MICHILAND</h1>
        <label htmlFor="pin">Introduzca el PIN</label>
        <input
          id="pin"
          type="password"
          inputMode="numeric"
          value={pin}
          onChange={(event) => setPin(event.target.value)}
          placeholder="Introduzca el PIN"
        />
        <button type="submit">Entrar</button>
      </form>
    </main>
  );
}

export default LoginScreen;
