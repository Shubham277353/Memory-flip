import { useEffect, useState } from "react";
import DisplayList from "./displayList";

export default function FetchingData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let ignore = false;
    fetch("https://dragonball-api.com/api/characters?limit=20")
      .then((res) => res.json())
      .then((result) => {
        if (!ignore) {
          setData(result.items);
          setIsLoading(false);
        }
      });
    return () => {
      ignore = true;
    };
  }, []);

  if (isLoading) {
    return (
      <div className="loader-container">
        <div className="spinner"></div>
        <h2>Loading characters...</h2>
      </div>
    );
  }
  return <DisplayList list={data} />;
}
