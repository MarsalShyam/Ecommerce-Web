import React from 'react';
import AliceCarousel from 'react-alice-carousel';
import 'react-alice-carousel/lib/alice-carousel.css';
import { homeCarouselData } from './MainCarouselData';



// const items = [
//     <div className="item" data-value="1">1</div>,
//     <div className="item" data-value="2">2</div>,
//     <div className="item" data-value="3">3</div>,
//     <div className="item" data-value="4">4</div>,
//     <div className="item" data-value="5">5</div>,
// ];

const MainCarousel = () => {
    const items=homeCarouselData.map((item)=><img className='cursor-pointer' role='presentation' src={item.image} alt=""/>)

    return(
        <AliceCarousel
        // mouseTracking
        items={items}
        // responsive={responsive}
        // controlsStrategy="alternate"
        disableButtonsControls
        autoPlay
        autoPlayInterval={1000}
        infinite
    />
    )
    
};
export default MainCarousel;