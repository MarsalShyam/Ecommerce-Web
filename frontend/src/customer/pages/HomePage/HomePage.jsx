import React from 'react'
import MainCarousel from '../../componets/HomeCarousel/MainCarousel'
import HomeSectionCarosel from '../../componets/HomeSectionCarosel/HomeSectionCarosel'

const HomePage = () => {
  return (
    <div>
      <MainCarousel/>
      <div>
        <HomeSectionCarosel/>
      </div>
    </div>
  )
}

export default HomePage
