import React from "react";

// Images
import img1 from "../../assets/p1.jpeg";
import img2 from "../../assets/p2.jpeg";
import img3 from "../../assets/p3.jpeg";
import img4 from "../../assets/p4.jpeg";
import img5 from "../../assets/p5.jpeg";
import img6 from "../../assets/p6.jpeg";
import img7 from "../../assets/p7.jpeg";
import img8 from "../../assets/p8.jpeg";
import img9 from "../../assets/p9.jpeg";
import img10 from "../../assets/p10.jpeg";
import img11 from "../../assets/p11.jpeg";
import img12 from "../../assets/p12.jpeg";
import img13 from "../../assets/p13.jpeg";
import img14 from "../../assets/p14.jpeg";
import img15 from "../../assets/p15.jpeg";

// Videos
import video1 from "../../assets/v1.mp4";
import video2 from "../../assets/v2.mp4";
import video3 from "../../assets/v3.mp4";
import video4 from "../../assets/v4.mp4";
import video5 from "../../assets/v5.mp4";
import video6 from "../../assets/v6.mp4";
import video7 from "../../assets/v7.mp4";
import video8 from "../../assets/v8.mp4";
import video9 from "../../assets/v9.mp4";

const galleryItems = [
  { type: "image", src: img1 },
  { type: "image", src: img2 },
  { type: "video", src: video1 },
  { type: "image", src: img3 },
  { type: "image", src: img4 },
  { type: "video", src: video2 },
  { type: "image", src: img5 },
  { type: "image", src: img6 },
  { type: "video", src: video3 },
  { type: "image", src: img7 },
  { type: "image", src: img8 },
  { type: "video", src: video4 },
  { type: "image", src: img9 },
  { type: "image", src: img10 },
  { type: "video", src: video5 },
  { type: "image", src: img11 },
  { type: "image", src: img12 },
  { type: "video", src: video6 },
  { type: "image", src: img13 },
  { type: "image", src: img14 },
  { type: "video", src: video7 },
  { type: "image", src: img15 },
  { type: "video", src: video8 },
  { type: "video", src: video9 },
];

export default function Gallery() {
  return (
    <section className="py-12 bg-gradient-to-b from-black via-gray-900 to-black ">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-white mb-6 text-center">
          Our <span className="text-orange-500">Gallery</span>
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {galleryItems.map((item, index) => (
            <div
              key={index}
              className="relative overflow-hidden rounded-xl shadow-lg group"
            >
              {item.type === "image" ? (
                <img
                  src={item.src}
                  alt="Gallery"
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition duration-500"
                />
              ) : (
                <video
                  src={item.src}
                  controls
                  loop
                  autoPlay
                  className="w-full h-64 object-cover"
                />
              )}

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                <p className="text-white text-lg font-semibold">
                  {/* Our Work */}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
