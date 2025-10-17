import React, { useState } from "react";
import axios from "axios";

const UrlForm = () => {
  const [originalUrl, setOriginalUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.post("http://localhost:5000/api/shorten", {
        originalUrl,
      });
      setShortUrl(response.data.shortUrl);
      setOriginalUrl("");
    } catch (error) {
      console.error("Error creating short URL:", error);
    }
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-md">
      <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
        <input
          type="url"
          placeholder="Enter your long URL"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          required
          className="flex-1 p-3 border border-gray-300 rounded-md focus:outline-none focus:ring focus:ring-blue-300"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white px-6 py-3 rounded-md hover:bg-blue-700 transition-all"
        >
          Shorten
        </button>
      </form>

      {shortUrl && (
        <div className="mt-4 p-4 bg-green-50 border border-green-200 rounded-md text-green-800 text-sm">
          Short URL:{" "}
          <a href={shortUrl} target="_blank" rel="noreferrer" className="text-green-700 underline">
            {shortUrl}
          </a>
        </div>
      )}
    </div>
  );
};

export default UrlForm;
