import React from 'react'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'
import { IoClose } from 'react-icons/io5'
import { useGlobal } from '../context/AppContext'
import { gridImages } from '../data/grid-images'
const ImagePreview = () => {

  const{show , setShow , imageID , setImageID } = useGlobal()
   
  const handleNavigate = (e)=>{
    let right = e.currentTarget.classList.contains('right-arrow')

    if(right){
     if(imageID >= gridImages.length){
        setImageID(1)
    }else{
        setImageID((prev)=>prev + 1)
    }
    }else{
        if(imageID<=1){
            setImageID(gridImages.length)
        }else{
            setImageID((prev) => prev - 1)
        }
    }

   
  } 

  return (
    <>
    <div className={`fixed select-none bg-black/50 z-200 top-0 h-full w-full ${show ? 'flex' : 'hidden'}  justify-center items-center`}>
     <IoClose onClick={()=> setShow(false)} className="text-4xl fixed top-5 right-5 cursor-pointer" />
        <div onClick={handleNavigate} className='text-4xl left-arrow fixed top-1/2 -translate-y-1/2 left-5 cursor-pointer'>
          <FaChevronLeft />
        </div>
     <div onClick={handleNavigate} className='text-4xl right-arrow fixed top-1/2 -translate-y-1/2 right-5 cursor-pointer'>
        <FaChevronRight  />
     </div>
     
     <div className='relative h-[80vh] w-[60vw] mx-auto'>
       <img src={gridImages[imageID - 1]?.image} className='h-[80vh] w-[60vw] object-cover mx-auto ' />
        <div className='name absolute bottom-0 w-full bg-green-500 text-white text-center py-1 text-3xl'>
         {gridImages[imageID-1].name}
        </div>
     </div>
    </div>
    
    </>
  )
}

export default ImagePreview