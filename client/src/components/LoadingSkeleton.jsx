import React from 'react';

const LoadingSkeleton = () => {
  return (
    <div className="container py-4">
      <div className="glass-card p-4 mb-4">
        <div className="skeleton" style={{ height: '200px' }}></div>
      </div>
      <div className="glass-card p-4 mb-4">
        <div className="skeleton" style={{ height: '150px' }}></div>
      </div>
      <div className="glass-card p-4">
        <div className="skeleton" style={{ height: '300px' }}></div>
      </div>
    </div>
  );
};

export default LoadingSkeleton;