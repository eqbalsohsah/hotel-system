
import { Box, Skeleton, Typography } from "@mui/material";
import { Pagination, Autoplay } from "swiper/modules";
import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";



import img1 from "../../../../assets/images/img1.jpg";
import img2 from "../../../../assets/images/img2.jpg";
import img3 from "../../../../assets/images/img3.jpg";
import CardItems from "../../Ui/sharedd/CardItems";

const imageData = [
  {
    img: img1,
    title: "Tabby Town",
    location: "indonasia",
    label: "popula choice",
  },
  {
    img: img2,
    title: "Anggana",
    location: "Bogor",
  },
  {
    img: img3,
    title: "Anggana",
    location: "Bogor",
  },
  {
    img: img1,
    title: "Anggana",
    location: "Bogor",
  },
  {
    img: img2,
    title: "Anggana",
    location: "Bogor",
  },
];

export default function Houses() {
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1700);

    return () => clearTimeout(timer);
  }, []);

  const swiperBreakPoints = {
    0: {
      slidesPerView: 1,
      spaceBetween: 10,
    },
    600: {
      slidesPerView: 2,
      spaceBetween: 15,
    },
    900: {
      slidesPerView: 3,
      spaceBetween: 20,
    },
    1200: {
      slidesPerView: 4,
      spaceBetween: 20,
    },
  };

  return (
    <Box sx={{ width: "85%", margin: "auto", padding: "20px 0" }}>
      {loading ? (
        <Skeleton
          variant="text"
          width="200px"
          height="40px"
          sx={{ marginLeft: ".5rem" }}
        />
      ) : (
        <Typography
          variant="body1"
          component="h2"
          sx={{
            fontWeight: "500",
            fontSize: "1.5rem",
            marginBottom: "20px",
            color: "#152c5b",
          }}
        >
          Houses with beauty backyard
        </Typography>
      )}

      <Box>
        <Swiper
          modules={[Pagination, Autoplay]}
          breakpoints={swiperBreakPoints}
          loop={true}
          speed={4000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
            dynamicBullets: true,
          }}
          style={{ paddingBottom: "25px" }}
        >
          {imageData.map((item, index) => (
            <SwiperSlide key={index}>
              <Box sx={{ paddingBlock: "10px" }}>
                <CardItems
                  img={item.img}
                  title={item.title}
                  location={item.location}
                  label={item.label}
                />
              </Box>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </Box>
  );
}
