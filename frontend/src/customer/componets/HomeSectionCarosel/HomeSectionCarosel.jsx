import React from 'react'
import AliceCarousel from 'react-alice-carousel'
import HomeSectionCard from '../HomeSectionCard/HomeSectionCard';
import KeyboardArrowLeftIcon from '@mui/icons-material/KeyboardArrowLeft';
// import { Transform } from '@mui/icons-material';
const HomeSectionCarosel = () => {
    const responsive = {
        0: { items: 1 },
        720: { items: 3 },
        1024: { items: 5.5 },
    };
    const items = [1, 1, 1, 1, 1].map((item) => <HomeSectionCard />)
    return (
        <div className='relative px-4 lg:px-8'>
            <div className='relative p-5'>
                <AliceCarousel
                    // mouseTracking
                    items={items}
                    responsive={responsive}
                    //   controlsStrategy="alternate"
                    disableButtonsControls
                    //   autoPlay
                    //   autoPlayInterval={1000}
                    infinite
                />
                <Button>ram</Button>
                {/* <Botton variant="contained" className="z-50 bg-white" sx={{position:'absolute', top:"8rem", right:"0rem",transform:"translateX(50%) rotate(90deg)", bgcolor:"white"}} aria-label="next">
                    <KeyboardArrowLeftIcon sx={{transform:"rotate(90deg)", color:"black"}}/>
                </Botton> */}
            </div>
        </div>

    )
}

export default HomeSectionCarosel
