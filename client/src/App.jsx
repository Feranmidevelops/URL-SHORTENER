import React from "react";
import UrlForm from "./components/urlForm";
import UrlList from "./components/UrlList";

function App() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center p-6">
      <header className="w-full max-w-3xl text-center py-10">
        <h1 className="text-4xl font-bold text-blue-600">URL Shortener 🔗</h1>
        <p className="text-gray-600 mt-2">Paste a long URL and get a shorter one instantly!</p>
      </header>

      <main className="w-full max-w-2xl">
        <UrlForm />
        <div className="mt-10">
          <h2 className="text-xl font-semibold text-gray-700 mb-4">My URLs</h2>
          <UrlList />
        </div>
      </main>

      {/* <footer className="mt-auto text-gray-500 text-sm py-6">
        Built by feranmiDevelops
      </footer> */}
    </div>
  );
}

export default App;
