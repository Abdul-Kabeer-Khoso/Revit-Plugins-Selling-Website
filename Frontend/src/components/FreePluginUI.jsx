import { useState, useEffect } from "react";
import FreePluginUI from "./FreePluginUI";
import api from "../api/axios";

const Download1MainSection = () => {
  const [plugins, setPlugins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFreePlugins = async () => {
      try {
        const res = await api.get("/download1");
        setPlugins(res.data);
      } catch (err) {
        console.error("Unable to fetch free plugins:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchFreePlugins();
  }, []);

  return <FreePluginUI plugins={plugins} loading={loading} />;
};

export default Download1MainSection;
