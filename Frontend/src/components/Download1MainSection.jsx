import { useState, useEffect } from "react";
import RevitPluginUI from "./RevitPluginUI";
import api from "../api/axios";

const Download1MainSection = () => {
  const [foundation, setFoundation] = useState([]);
  const [structural, setStructural] = useState([]);
  const [floor, setFloor] = useState([]);
  const [beams, setBeams] = useState([]);
  const [information, setInformation] = useState([]);
  const [xl, setXl] = useState([]);

  const [loading, setLoading] = useState(true);

  const setData = (data) => {
    setFoundation(data.foundation);
    setStructural(data.structural);
    setFloor(data.floor);
    setBeams(data.beams);
    setInformation(data.information);
    setXl(data.xl);
    console.log(data);
  };

  useEffect(() => {
    api
      .get(`${import.meta.env.VITE_API_URL}/api/download-1`)
      .then((res) => {
        // console.log(res.data.foundation);
        setData(res.data);
      })
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  return (
    <div>
      <RevitPluginUI
        foundation={foundation}
        beams={beams}
        structural={structural}
        information={information}
        floor={floor}
        xl={xl}
        loading={loading}
      />
    </div>
  );
};

export default Download1MainSection;
