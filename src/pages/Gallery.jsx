import React, { useState, useEffect } from "react";
import galleryData from "../data/galleryData";

const Gallery = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [visibleImages, setVisibleImages] = useState(6);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [allImages, setAllImages] = useState([]);

  const categories = [
    "All",
    "CorporateShoot",
    "Engagement",
    "Event",
    "FashionShoot",
    "Newborn",
    "Wedding",
  ];

  const getImagePath = (category, fileName) => {
    return new URL(
      `../assets/images/${category}/${fileName}`,
      import.meta.url
    ).href;
  };

  const fallbackImage = new URL(
    `../assets/images/fallback.png`,
    import.meta.url
  ).href;

  const getImages = () => {
    if (activeTab === "All") {
      return categories.slice(1).flatMap((category) =>
        galleryData[category]?.map((img) => ({
          ...img,
          category,
          src: getImagePath(category, img.fileName),
        })) || []
      );
    }
    return (
      galleryData[activeTab]?.map((img) => ({
        ...img,
        category: activeTab,
        src: getImagePath(activeTab, img.fileName),
      })) || []
    );
  };

  const images = getImages();
  const filteredImages = images.slice(0, visibleImages);

  // Update allImages when images change
  useEffect(() => {
    setAllImages(images);
  }, [images]);

  const handleViewMore = () => {
    setVisibleImages(prev => Math.min(prev + 3, images.length));
  };

  const formatCategoryName = (cat) => {
    return cat.replace(/([A-Z])/g, ' $1').trim();
  };

  // Lightbox functions
  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeLightbox = () => {
    setLightboxOpen(false);
    document.body.style.overflow = 'unset';
  };

  const goToPrevious = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === 0 ? allImages.length - 1 : prevIndex - 1
    );
  };

  const goToNext = () => {
    setCurrentImageIndex((prevIndex) => 
      prevIndex === allImages.length - 1 ? 0 : prevIndex + 1
    );
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!lightboxOpen) return;
      
      if (e.key === 'Escape') {
        closeLightbox();
      } else if (e.key === 'ArrowLeft') {
        goToPrevious();
      } else if (e.key === 'ArrowRight') {
        goToNext();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxOpen]);

  return (
    <div className="bg-black min-h-screen py-10 px-5 lg:px-10">
      <div className="max-w-7xl mx-auto bg-gray-900 rounded-3xl shadow-2xl p-8 lg:p-10 border border-gray-800">
        
        {/* Category Tabs */}
        <div className="mb-10 overflow-x-auto pb-3">
          <div className="flex gap-3 justify-start lg:justify-center min-w-max">
            {categories.map((cat, index) => (
              <button
                key={cat}
                onClick={() => {
                  setActiveTab(cat);
                  setVisibleImages(6);
                }}
                className={`relative px-6 py-3 font-semibold rounded-full transition-all duration-300 whitespace-nowrap ${
                  activeTab === cat 
                    ? 'bg-gradient-to-r from-green-500 to-green-700 text-white shadow-lg shadow-green-500/30 border-transparent' 
                    : 'bg-transparent text-gray-400 border-2 border-gray-700 hover:border-green-500 hover:text-white'
                }`}
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {formatCategoryName(cat)}
              </button>
            ))}
          </div>
        </div>

        {/* Images Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-12">
          {filteredImages.map((img, index) => (
            <div 
              key={`${img.category}-${img.id}`} 
              className="group relative rounded-xl overflow-hidden border border-gray-800 hover:border-green-500/30 transition-all duration-300 animate-fadeInUp cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
              onClick={() => openLightbox(images.indexOf(img))}
            >
              <div className="relative h-[350px] overflow-hidden bg-gray-800">
                <img
                  src={img.src}
                  alt={img.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                  onError={(e) => e.target.src = fallbackImage}
                />
                
                {/* Category Badge */}
                <span className="absolute top-4 right-4 px-4 py-2 bg-black/80 text-green-500 text-sm font-semibold rounded-full border border-green-500/30 backdrop-blur-sm z-10">
                  {formatCategoryName(img.category)}
                </span>

                {/* Hover Overlay with Eye Icon */}
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-green-500/20 backdrop-blur-sm p-5 rounded-full border-2 border-green-500 transform scale-0 group-hover:scale-100 transition-transform duration-300">
                    <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View More Button */}
        {visibleImages < images.length && (
          <div className="text-center">
            <button 
              onClick={handleViewMore} 
              className="group relative px-12 py-4 bg-gradient-to-r from-green-500 to-green-700 text-white font-semibold text-lg rounded-full shadow-lg shadow-green-500/30 hover:shadow-xl hover:shadow-green-500/40 transition-all duration-300 hover:-translate-y-1 min-w-[200px] flex items-center justify-center gap-3 mx-auto"
            >
              <span>View More</span>
              <svg className="w-6 h-6 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path d="M5 12h14M12 5l7 7-7 7"/>
              </svg>
            </button>
          </div>
        )}
      </div>

      {/* Lightbox Modal - With Single Arrows */}
      {lightboxOpen && allImages[currentImageIndex] && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          {/* Close Button */}
          <button 
            className="absolute top-6 right-6 text-white hover:text-green-500 transition-colors z-50"
            onClick={closeLightbox}
          >
            <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Previous Button - Single Arrow */}
          <button 
            className="absolute left-4 md:left-10 text-white hover:text-green-500 transition-colors z-50 group"
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
          >
            <svg className="w-12 h-12 transform group-hover:scale-110 group-hover:-translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Next Button - Single Arrow */}
          <button 
            className="absolute right-4 md:right-10 text-white hover:text-green-500 transition-colors z-50 group"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
          >
            <svg className="w-12 h-12 transform group-hover:scale-110 group-hover:translate-x-1 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Image Container */}
          <div 
            className="relative max-w-7xl mx-auto px-4 w-full h-full flex items-center justify-center"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative bg-gray-900 rounded-2xl overflow-hidden max-h-[90vh] max-w-[90vw]">
              <img
                src={allImages[currentImageIndex].src}
                alt={allImages[currentImageIndex].title}
                className="max-h-[90vh] max-w-[90vw] object-contain"
                onError={(e) => e.target.src = fallbackImage}
              />

              {/* Image Info */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black via-black/80 to-transparent p-6 text-white">
                <h3 className="text-2xl font-bold mb-2">{allImages[currentImageIndex].title}</h3>
                {allImages[currentImageIndex].description && (
                  <p className="text-gray-300 mb-3">{allImages[currentImageIndex].description}</p>
                )}
                <div className="flex flex-wrap gap-4 text-sm text-gray-400 mb-3">
                  <span className="flex items-center gap-1">
                    <span className="text-green-500">📷</span> 
                    {formatCategoryName(allImages[currentImageIndex].category)}
                  </span>
                  {allImages[currentImageIndex].date && (
                    <span className="flex items-center gap-1">
                      <span className="text-green-500">📅</span> 
                      {allImages[currentImageIndex].date}
                    </span>
                  )}
                  {allImages[currentImageIndex].location && (
                    <span className="flex items-center gap-1">
                      <span className="text-green-500">📍</span> 
                      {allImages[currentImageIndex].location}
                    </span>
                  )}
                </div>
                {allImages[currentImageIndex].tags && allImages[currentImageIndex].tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {allImages[currentImageIndex].tags.map((tag, i) => (
                      <span key={i} className="px-3 py-1 bg-green-500/20 text-green-500 text-xs rounded-full border border-green-500/30">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              {/* Image Counter */}
              <div className="absolute top-4 left-4 bg-black/80 text-white px-4 py-2 rounded-full text-sm border border-green-500/30">
                {currentImageIndex + 1} / {allImages.length}
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeInUp {
          animation: fadeInUp 0.6s ease forwards;
        }
      `}</style>
    </div>
  );
};

export default Gallery;