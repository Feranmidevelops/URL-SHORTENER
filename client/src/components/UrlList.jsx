import React, { useEffect, useState } from "react";
import axios from "axios";

const UrlList = () => {
  const [urls, setUrls] = useState([]);

  useEffect(() => {
    const fetchUrls = async () => {
      try {
        const response = await axios.get("http://localhost:5000/api/urls");
        setUrls(response.data);
      } catch (error) {
        console.error("Error fetching URLs:", error);
      }
    };
    fetchUrls();
  }, []);

  return (
    <div className="bg-white rounded-xl shadow-md p-6">
      {urls.length === 0 ? (
        <p className="text-gray-500 text-center">No URLs yet. Add one above!</p>
      ) : (
        <ul className="space-y-3">
          {urls.map((url) => (
            <li
              key={url._id}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-md hover:bg-gray-100"
            >
              <a
                href={url.originalUrl}
                target="_blank"
                rel="noreferrer"
                className="truncate text-blue-600 hover:underline"
              >
                {url.originalUrl}
              </a>
              <a
                href={url.shortUrl}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-gray-600 font-medium hover:text-blue-600"
              >
                {url.shortUrl}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UrlList;
