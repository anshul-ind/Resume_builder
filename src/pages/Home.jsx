import { useEffect } from "react";
import API from "../services/api.js";

function Home() {

  useEffect(() => {
    API.get("/test")
      .then(res => console.log(res.data))
      .catch(err => console.log(err));
  }, []);

  return <h1 className="text-3xl">Landing Page</h1>;
}

export default Home;
