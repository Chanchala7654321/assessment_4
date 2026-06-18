import React from "react";
import { galleryData } from "../data/galleryData";

function Gallery() {
  return (
    <>
      {galleryData.map((item) => {
        return (
          <div key={item.id}>
            <img src={item.imageUrl} alt={item.title} />
            <p>{item.title}</p>
          </div>
        );
      })}
    </>
  );
}

export default Gallery;
