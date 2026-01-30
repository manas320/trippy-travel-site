import DestinationData from "./DestinationData";
import "./DestinationStyles.css";
import Mountain1 from "../assets/1.jpg";
import Mountain2 from "../assets/2.jpg";
import Mountain3 from "../assets/3.jpg";
import Mountain4 from "../assets/4.jpg";

const Destination = () => {
  return (
    <div className="destination">
      <h1>Popular Destinations</h1>
      <p>Tours give you the opportunity to see a lot, within a time frame.</p>

      <DestinationData
        className="first-des"
        heading="Taal Volcano, Batangas"
        text="One of the most iconic views in the Philippines, the Taal Volcano boasts a lake within a lake. Its unique geography and stunning blue waters make it a must-visit for hikers and nature lovers alike."
        img1={Mountain1}
        img2={Mountain2}
      />

      <DestinationData
        className="first-des-reverse"
        heading="Mt. Daguldul, Batangas"
        text="If you're looking for a hike that offers both mountain views and a beach side trip, Mt. Daguldul is the perfect spot. The trail is surrounded by lush greenery and ends with a refreshing coastal breeze."
        img1={Mountain3}
        img2={Mountain4}
      />
    </div>
  );
};

export default Destination;