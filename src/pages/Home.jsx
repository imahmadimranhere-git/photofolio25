import React from 'react'
import { gridImages } from '../data/grid-images'
import SingleImage from '../components/SingleImage'
import Button from '../components/Button'
import ImagePreview from '../components/ImagePreview'


const Home = () => {
  return (
    <>
    <ImagePreview />

      {/* Hero Section */}
      <div className="container mx-auto min-h-[60vh] flex flex-col justify-center items-center text-center px-4 space-y-6">
        
       <h1 className="text-4xl font-semibold leading-tight text-white">
       I'm <span className="name">Alex Morgan</span> a Professional <br />
       Photographer from New York City.
      </h1>


        <p className="text-xl text-gray-400 max-w-2xl">
          Lorem ipsum dolor sit, amet consectetur adipisicing elit. Vero
          reprehenderit facilis aliquid? Fuga, quia? Facere repellat saepe?
        </p>

        <Button content='Available For Hire' color={'bg-[#27A776] '} link="https://wa.me/923335822910?text=Hello!%20I%20came%20across%20your%20portfolio%20and%20I%E2%80%99m%20impressed%20with%20your%20work.%20I%20would%20like%20to%20discuss%20a%20potential%20project%20with%20you.%20Are%20you%20available%20to%20chat%3F" />

      </div>

      {/* Grid Section */}
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4'>
        {gridImages.map((item, index) => (
          <SingleImage {...item} key={index} />
        ))}
      </div>
    </>
  )
}

export default Home
