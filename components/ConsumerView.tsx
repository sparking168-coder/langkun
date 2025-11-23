import React, { useState, useEffect, useCallback } from 'react';
import { RideStatus, Coordinates } from '../types';

const ConsumerView: React.FC = () => {
  const [status, setStatus] = useState<RideStatus>(RideStatus.IDLE);
  const [eta, setEta] = useState<number | null>(null);
  const [userLocation, setUserLocation] = useState<Coordinates | null>(null);

  useEffect(() => {
    // Simulate getting location
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude
          });
        },
        () => {
          // Fallback if denied
          setUserLocation({ lat: 34.0522, lng: -118.2437 });
        }
      );
    }
  }, []);

  const requestRestroom = () => {
    setStatus(RideStatus.SEARCHING);
    
    // Simulate finding a vehicle
    setTimeout(() => {
      setStatus(RideStatus.EN_ROUTE);
      setEta(5); // 5 minutes away
    }, 2000);
  };

  const cancelRequest = () => {
    setStatus(RideStatus.IDLE);
    setEta(null);
  };

  // Simulate ride progress
  useEffect(() => {
    if (status === RideStatus.EN_ROUTE && eta !== null && eta > 0) {
      const timer = setInterval(() => {
        setEta((prev) => (prev && prev > 1 ? prev - 1 : 0));
      }, 2000); // Speed up time for demo

      return () => clearInterval(timer);
    } else if (status === RideStatus.EN_ROUTE && eta === 0) {
      setStatus(RideStatus.ARRIVED);
    }
  }, [status, eta]);

  const unlockDoor = () => {
    setStatus(RideStatus.IN_USE);
  };

  const finishSession = () => {
    setStatus(RideStatus.COMPLETED);
    setTimeout(() => {
      setStatus(RideStatus.IDLE);
      setEta(null);
    }, 3000);
  };

  return (
    <div className="relative h-[calc(100vh-64px)] w-full overflow-hidden bg-slate-100">
      {/* Simulated Map Background */}
      <div className="absolute inset-0 z-0 opacity-40 pointer-events-none overflow-hidden flex items-center justify-center">
        {/* Simple grid to simulate map */}
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#cbd5e1" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
          
          {/* Roads Simulation */}
          <path d="M 0 500 L 2000 500" stroke="#94a3b8" strokeWidth="20" />
          <path d="M 500 0 L 500 2000" stroke="#94a3b8" strokeWidth="20" />
          
          {/* User Marker */}
          <circle cx="50%" cy="50%" r="10" fill="#0f766e" className="animate-pulse" />
          <circle cx="50%" cy="50%" r="40" fill="#0f766e" fillOpacity="0.2" className="animate-ping" />
        </svg>
      </div>

      {/* Floating UI Panel */}
      <div className="absolute bottom-0 left-0 right-0 p-4 z-10 md:bottom-auto md:top-8 md:left-8 md:right-auto md:w-96">
        <div className="bg-white rounded-xl shadow-xl border border-slate-200 p-6 backdrop-blur-sm bg-opacity-95">
          
          {status === RideStatus.IDLE && (
            <div className="text-center space-y-4">
              <h2 className="text-xl font-bold text-slate-800">Need Relief?</h2>
              <p className="text-slate-500">The world's cleanest autonomous restrooms, on demand.</p>
              <div className="flex justify-center py-4">
                 <div className="h-32 w-32 bg-teal-50 rounded-full flex items-center justify-center border-4 border-teal-100">
                    <span className="text-6xl">🚽</span>
                 </div>
              </div>
              <button
                onClick={requestRestroom}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-4 px-4 rounded-lg shadow-lg transform transition active:scale-95 text-lg"
              >
                Request Now
              </button>
            </div>
          )}

          {status === RideStatus.SEARCHING && (
            <div className="text-center space-y-4">
               <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-teal-600 mx-auto"></div>
               <h3 className="text-lg font-semibold text-slate-700">Locating nearest pod...</h3>
               <button onClick={cancelRequest} className="text-red-500 text-sm hover:underline">Cancel</button>
            </div>
          )}

          {status === RideStatus.EN_ROUTE && (
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b pb-4">
                <div>
                  <h3 className="text-lg font-bold text-slate-800">Pod #42 En Route</h3>
                  <p className="text-slate-500 text-sm">Ideally sanitized • 5-Star Cleanliness</p>
                </div>
                <div className="text-right">
                  <span className="text-2xl font-bold text-teal-600">{eta} min</span>
                  <p className="text-xs text-slate-400">ETA</p>
                </div>
              </div>
              <div className="bg-slate-100 p-3 rounded-lg flex items-center gap-3">
                 <div className="h-10 w-10 bg-white rounded-full flex items-center justify-center shadow-sm">🚐</div>
                 <div className="flex-1">
                    <div className="h-2 bg-slate-200 rounded-full overflow-hidden">
                       <div className="h-full bg-teal-500 w-2/3 animate-pulse"></div>
                    </div>
                 </div>
              </div>
              <button onClick={cancelRequest} className="w-full border border-slate-300 py-2 rounded-lg text-slate-600 hover:bg-slate-50">Cancel Request</button>
            </div>
          )}

          {status === RideStatus.ARRIVED && (
            <div className="text-center space-y-4">
              <div className="bg-green-100 text-green-800 p-3 rounded-lg font-medium">
                Pod has arrived!
              </div>
              <p className="text-sm text-slate-600">Please stand clear of the doors while they open.</p>
              <button
                onClick={unlockDoor}
                className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 px-4 rounded-lg shadow-md"
              >
                Unlock & Enter
              </button>
            </div>
          )}

          {status === RideStatus.IN_USE && (
            <div className="text-center space-y-6">
              <h2 className="text-xl font-bold text-slate-800">Occupied</h2>
              <div className="flex justify-center">
                <div className="relative">
                  <span className="text-6xl animate-pulse">🔒</span>
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">Busy</span>
                </div>
              </div>
              <p className="text-slate-500 text-sm">Your session is active. Air filtration max power.</p>
              <button
                onClick={finishSession}
                className="w-full border-2 border-slate-300 hover:bg-slate-50 text-slate-700 font-bold py-3 px-4 rounded-lg"
              >
                Finish & Unlock
              </button>
            </div>
          )}

          {status === RideStatus.COMPLETED && (
            <div className="text-center space-y-4">
               <h2 className="text-2xl font-bold text-teal-600">Thank you!</h2>
               <p className="text-slate-600">The pod is now self-cleaning for the next user.</p>
               <div className="flex justify-center gap-2 text-2xl text-yellow-400">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
               </div>
            </div>
          )}

        </div>
      </div>
    </div>
  );
};

export default ConsumerView;
