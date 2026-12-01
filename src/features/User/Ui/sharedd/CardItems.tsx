import { Box, Typography } from "@mui/material";

  interface  CardProps{
        img:string;
        title:string;
        location:string;
        label?:string;
    }
export default function CardItems({img,title,location,label}:CardProps) {

  return (
    <>
    <Box sx={{position:"relative",display:"inline-block"}}>
        <img src={img}
        alt={title}
        style={{
            width:"250px",
        height:"180px",
    borderRadius:"15px"}}
            />
            {label && (
                <Box
                sx={{
                    position:"absolute",
                    top:"8px",
                    right:"8px",
                    backgroundColor:"#ff4988",
                    color:"#fff",
                    padding:"4px 8px ",
                    borderRadius:"4px",
                    fontSize:"0.8rem"

                }}
                >
                    {label}

                    </Box>
            )}
            <Box sx={{margin:"8px"}}>
                <Typography
                variant="body2"
                component="h6"
                sx={{fontWeight:"bold",color:"#152c58"}}>
{title}
                </Typography>
                        <Typography
                variant="body1"
                component="p"
                sx={{fontWeight:"bold",color:"#B0B0B0"}}>
{location}
                </Typography>


            </Box>

    </Box>

    </>
  )
}
