import React from "react";
import HeroSection from "../components/HeroSection";
import CardComponent from "../components/CardComponent";

const Home = () => {
  return (
    <div>
      <HeroSection />
      <div className="container">
        <div className="row">
          <div className="col-md-4">
            <CardComponent
              title="Fast UI Development"
              desc="Build faster using ready components."
            />
          </div>
          <div className="col-md-4">
            <CardComponent
              title="Modern Designs"
              desc="Beautiful and minimal user interfaces."
            />
          </div>
          <div className="col-md-4">
            <CardComponent
              title="Responsive Layout"
              desc="Mobile-friendly design using Bootstrap."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
