import React from 'react';
import { servicesData } from '../data/servicesData';

const Services = () => {
  
  const whatsappNumber = "923335822910";

  const generateWhatsAppMessage = (service) => {
    const message = `Hi! I'm interested in your *${service.packageName}* package.
    
📸 Package: ${service.title}
💰 Price: Starting at ${service.price}
📝 Description: ${service.description}

I would like to book this service. Please provide more details.

Thanks!`;

    return encodeURIComponent(message);
  };

  const handleWhatsAppClick = (service) => {
    const message = generateWhatsAppMessage(service);
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="services-page">
      <div className="services-grid">
        {servicesData.map((service) => (
          <div className="service-card" key={service.id}>
            <div className="service-icon">{service.icon}</div>
            <h2 className="service-title">{service.title}</h2>
            <p className="service-description">{service.description}</p>
            <div className="service-price">
              <span className="price-label">Starting at:</span>
              <span className="price-value">{service.price}</span>
            </div>
            <button 
              onClick={() => handleWhatsAppClick(service)}
              className="book-now-btn"
            >
              <span className="btn-icon">📱 Book on WhatsApp</span>
               →
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
