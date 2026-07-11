function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-96 rounded-lg bg-white p-8 shadow-lg">
        <h1 className="mb-6 text-center text-3xl font-bold">
          FAATPRO CRM
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="mb-4 w-full rounded border p-3"
        />

        <input
          type="password"
          placeholder="Password"
          className="mb-4 w-full rounded border p-3"
        />

        <button className="w-full rounded bg-blue-600 p-3 text-white">
          Login
        </button>
      </div>
    </div>
  );
}

export default LoginPage;