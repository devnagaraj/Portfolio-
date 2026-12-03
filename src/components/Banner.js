import React from "react";
import Image from "react-bootstrap/Image";
import bannerImg from "../assets/naga.jpeg.png";

const Banner = () => {
  return (
    <>
      <style>{`
        .banner-image-box{
          margin: 24px auto;
          padding: 8px;
          display: block;
          max-width: 320px;
        }

        .banner-photo {
          display: block;
          width: 100%;
          height: auto;
          object-fit: cover;
          object-position: center top;
        }

        .banner-text-box{
         margin: 16px auto 24px auto;
          padding: 12px 16px;
          max-width: 680px;
          text-align: center;
        
        }
      `}</style>

      <div className="banner-image-box">
        <Image
          src={bannerImg}
          fluid
          alt="Nagarajan"
          className="banner-photo"
        />
      </div>
       
       <div className="banner-text-box">
        <h3 className="fw-bold ">Hi,I'm Nagarajan</h3>
          <p className="justify-content-center">
           A full-stack developer and Data Analyst passionate about building fast, accessible, and beautiful digital products. Welcome to my portfolio.
          </p>
       </div>
       
    </>
  );
};

export default Banner;