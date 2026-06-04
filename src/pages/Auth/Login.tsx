import { useState } from "react";

import {
  signIn,
  signInWithGoogle,
  signUp,
} from "../../services/auth.service";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async () => {
    const { error } = await signIn(
      email,
      password
    );

    if (error) {
      alert(error.message);
      return;
    }

    window.location.href =
      "/dashboard";
  };

  const register = async () => {
    const { error } = await signUp(
      email,
      password
    );

    if (error) {
      alert(error.message);
    } else {
      alert(
        "Account Created"
      );
    }
  };

  return (
    <div className="h-screen flex items-center justify-center">
      <div className="w-full max-w-md border rounded-xl p-8">

        <h1 className="text-3xl font-bold mb-6">
          FinanceAI
        </h1>

        <input
          className="w-full border p-3 rounded mb-3"
          placeholder="Email"
          onChange={(e) =>
            setEmail(
              e.target.value
            )
          }
        />

        <input
          type="password"
          className="w-full border p-3 rounded mb-3"
          placeholder="Password"
          onChange={(e) =>
            setPassword(
              e.target.value
            )
          }
        />

        <button
          onClick={login}
          className="w-full bg-black text-white p-3 rounded mb-3"
        >
          Login
        </button>

        <button
          onClick={register}
          className="w-full border p-3 rounded mb-3"
        >
          Register
        </button>

        <button
          onClick={() =>
            signInWithGoogle()
          }
          className="w-full border p-3 rounded"
        >
          Continue With Google
        </button>

      </div>
    </div>
  );
}
