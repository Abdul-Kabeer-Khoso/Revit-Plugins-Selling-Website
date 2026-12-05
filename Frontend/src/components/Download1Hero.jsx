import { useEffect, useState } from "react";
import ribbon from "./../assets/ribbon.png";
import api from "../api/axios";
import SkeletonList from "./loader/SkeletonList";
import FreeRevitPurchase from "./FreeRevitPurchase";

const Download1Hero = () => {
  const [revit, setRevit] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get(`${import.meta.env.VITE_API_URL}/api/download1`)
      .then((res) => {
        setRevit(res.data);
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
      <div className="flex-col justify-center items-center mt-8 p-5">
        <p className="text-2xl md:text-4xl font-bold text-center uppercase ">
          Smarter Revit Structural Design Starts Here.
        </p>
        <p className="mt-2 lg:mt-0 text-xl md:text-2xl font-semibold text-center">
          Built on 25 years of hands-on global project delivery. Made for Revit.
          Made for engineers.
        </p>
      </div>
      <div className="mb-13 mt-5 shadow-2xl p-5">
        <img src={ribbon} alt="Ribbon Image" className="w-[100%]" />
      </div>
      {loading ? (
        <SkeletonList count={2} />
      ) : (
        revit.map((elem, idx) => (
          <FreeRevitPurchase
            key={idx}
            id={elem._id}
            revitVersion={elem.revitVersion}
          />
        ))
      )}
      <div className="px-4 my-12 mx-5">
        <p className="text-xl font-semibold">
          INSTALLATION AND ACTIVATION INSTRUCTIONS:
        </p>
        <br></br>
        <p className="text-lg">
          After purchase, you will receive an email containing your License Key
          and the download link for the plugin. <br></br>
          <br></br> 1. Install the plugin. <br></br>
          <br></br>2. Open Autodesk Revit. <br></br>
          <br></br>3. Go to the HamstrUK Plugin ribbon. <br></br>
          <br></br>4. Click the Key command located at the top right corner.{" "}
          <br></br>
          <br></br>5. Enter the License Key you received via email. <br></br>
          <br></br>6. Click Activate License. <br></br>
          <br></br>Note: All licenses are annual per user and apply only to the
          specific Revit version purchased. Each version of Autodesk Revit
          requires its own compatible version of the HamstrUK Plug In. Licenses
          and installations are sold separately for each Revit version.{" "}
          <br></br>
          <br></br> The purchase date will be considered the start date of your
          license, and the annual period will be counted from that date.{" "}
          <br></br>If you do not receive your registration key within 24 hours
          of purchasing the plugin, please send a follow up email to
          support@hamstruk.com.
        </p>
      </div>
      <hr></hr>
    </div>
  );
};

export default Download1Hero;
