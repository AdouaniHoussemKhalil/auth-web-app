import React from 'react';

interface BackgroundProps {
  image?: string;
  children: React.ReactNode;
}

const Background: React.FC<BackgroundProps> = ({ children, image }) => {
  return (
    <div
      className="flex items-center justify-center min-h-screen bg-white bg-cover bg-center"
      style={{
        backgroundImage: image ? `url(${image})` : "none", 
      }}
    >
      {children}
    </div>
  );
};

export default Background;
