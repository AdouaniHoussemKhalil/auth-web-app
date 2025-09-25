import React from "react";

const RouteLoader = ({ children }: { children: React.ReactNode }) => {
  return (
    <React.Suspense fallback={<LoadingComponent />}>
      {children}
    </React.Suspense>
  );
};

const LoadingComponent = (): JSX.Element => {
  return (
    <div className="w-full h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-4 border-gray-200 border-t-blue-600"></div>
      <span className="ml-4 text-lg">Chargement...</span>
    </div>
  );
};

export default RouteLoader;
