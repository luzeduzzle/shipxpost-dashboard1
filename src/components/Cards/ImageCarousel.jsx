import React, { useState, useEffect } from "react";
import { Box, IconButton } from "@mui/material";

const ImageCarousel = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [autoPlay, setAutoPlay] = useState(true);

  const banners = [
    "https://kr-shipmultichannel-mum.s3.ap-south-1.amazonaws.com/agreements/1717500426MF9X2.png",
    "https://kr-shipmultichannel-mum.s3.ap-south-1.amazonaws.com/agreements/1742387086A07hK.png",
    "https://kr-shipmultichannel-mum.s3.ap-south-1.amazonaws.com/agreements/1737632021wZqGn.png",
    "https://kr-shipmultichannel-mum.s3.ap-south-1.amazonaws.com/agreements/1725954795IIOJj.png",
    "https://kr-shipmultichannel-mum.s3.ap-south-1.amazonaws.com/agreements/1734507612MJyQo.png",
    "https://kr-shipmultichannel-mum.s3.ap-south-1.amazonaws.com/agreements/1723022890NL2aw.png",
    "https://kr-shipmultichannel-mum.s3.ap-south-1.amazonaws.com/agreements/17309752929pkE6.png",
  ];

  // Auto-rotate carousel
  useEffect(() => {
    if (!autoPlay) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % banners.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [autoPlay, banners.length]);

  return (
    <Box
      sx={{
        width: "100%",
        position: "relative",
        borderRadius: "12px",
        overflow: "hidden",
      }}
    >
      {/* Carousel Items */}
      <Box
        sx={{
          display: "flex",
          height: "100%",
          transition: "transform 0.5s ease",
          transform: `translateX(-${activeIndex * 100}%)`,
        }}
      >
        {banners.map((banner, index) => (
          <Box
            key={index}
            sx={{
              minWidth: "100%",
              height: "100%",
              position: "relative",
              overflow: "hidden",
            }}
          >
            <img
              src={banner}
              alt={`banner${index}`}
              style={{
                width: "100%",
                height: "100%",
                objectFit: "contain", // Changed to 'contain' to show full banner
                cursor: "pointer",
              }}
              onError={(e) => {
                e.target.src =
                  "https://via.placeholder.com/800x300?text=Banner+Not+Found";
              }}
            />
          </Box>
        ))}
      </Box>

      
    </Box>
  );
};

export default ImageCarousel;
