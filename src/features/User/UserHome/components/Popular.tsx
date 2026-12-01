
import {

  useQuery,

} from "@tanstack/react-query";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { axiosInstance } from "../../../../api/axiosInstance";

import {
  Box,
  Button,
  Container,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Grid,
} from "@mui/material";

import {

  FavoriteBorder,
  Visibility,
} from "@mui/icons-material";

// ================= TYPES =================

interface RoomType {
  _id: string;
  roomNumber: string;
  images: string[];
  price: number;
}

interface AdsType {
  _id: string;
  room: RoomType;
}

interface AdsResponseType {
  data: {
    ads: AdsType[];
  };
}




// ================= COMPONENT =================

export default function Popular() {
  const navigate = useNavigate();


  const [loginModel, setLoginModel] = useState(false);



  const { data: adsData = [] } = useQuery<AdsType[]>({
    queryKey: ["popularAds"],

    queryFn: async () => {
      const response =
        await axiosInstance.get<AdsResponseType>(
          "/portal/ads",
          {
            params: {
              page: 1,
              size: 5,
            },
          }
        );

      return response.data.data.ads || [];
    },
  });



  const images = adsData.flatMap((ad) =>
    (ad.room.images || []).map((image) => ({
      image,
      roomId: ad.room._id,
    }))
  );

  // ================= FIND FAVORITE =================




  return (
    <>
      <Container maxWidth="lg" sx={{ py: 3 }}>
        <Grid container spacing={2}>
          {/* BIG IMAGE */}

          <Grid size={6}>
            {images[0] && (
              <Box
                sx={{
                  position: "relative",
                  height: "400px",
                  overflow: "hidden",
                  borderRadius: "8px",
                  "&:hover .overlay": {
                    opacity: 1,
                  },
                }}
              >
                <img
                  src={images[0].image}
                  alt="Room"
                  style={{
                    width: "100%",
                    height: "100%",
                    objectFit: "cover",
                  }}
                />

                <Box
                  className="overlay"
                  sx={{
                    position: "absolute",
                    inset: 0,
                    backgroundColor: "rgba(0,0,0,0.4)",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    gap: 2,
                    opacity: 0,
                    transition: "opacity 0.3s ease",
                  }}
                >
<FavoriteBorder sx={{
                      color: "white",
                      fontSize: 25,
                      cursor: "pointer",
                    }}/>

                  <Visibility
                    sx={{
                      color: "white",
                      fontSize: 25,
                      cursor: "pointer",
                    }}
                  />
                </Box>
              </Box>
            )}
          </Grid>

          {/* SMALL IMAGES */}

          <Grid size={6}>
            <Grid container spacing={2}>
              {images.slice(1, 5).map((item, index) => (
                <Grid
                  size={6}
                  key={`${item.roomId}-${index}`}
                >
                  <Box
                    sx={{
                      position: "relative",
                      height: "192px",
                      borderRadius: "8px",
                      overflow: "hidden",
                      "&:hover .overlay": {
                        opacity: 1,
                      },
                    }}
                  >
                    <img
                      src={item.image}
                      alt={`Room ${index + 2}`}
                      style={{
                        width: "100%",
                        height: "192px",
                        objectFit: "cover",
                      }}
                    />

                    <Box
                      className="overlay"
                      sx={{
                        position: "absolute",
                        inset: 0,
                        backgroundColor: "rgba(0,0,0,0.4)",
                        display: "flex",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: 2,
                        opacity: 0,
                        transition: "0.3s ease",
                      }}
                    >

<FavoriteBorder sx={{
                      color: "white",
                      fontSize: 25,
                      cursor: "pointer",
                    }}/>
                      <Visibility
                        sx={{
                          color: "white",
                          fontSize: 25,
                          cursor: "pointer",
                        }}
                      />
                    </Box>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Grid>
        </Grid>

        {/* LOGIN DIALOG */}

        <Dialog
          open={loginModel}
          onClose={() => setLoginModel(false)}
        >
          <DialogTitle>
            Login Required
          </DialogTitle>

          <DialogContent>
            You need to login first to add this room to your favorites.
          </DialogContent>

          <DialogActions>
            <Button
              onClick={() => setLoginModel(false)}
              color="inherit"
            >
              Cancel
            </Button>

            <Button
              variant="contained"
              onClick={() => {
                setLoginModel(false);
                navigate("/auth/login");
              }}
            >
              Login
            </Button>
          </DialogActions>
        </Dialog>
      </Container>
    </>
  );
}
