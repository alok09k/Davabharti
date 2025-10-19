'use client';
import { useState, useEffect } from 'react';
import { IoLocation } from 'react-icons/io5';
import { MdOutlineMyLocation } from 'react-icons/md';

export default function LocationBox() {
  const [location, setLocation] = useState('Detecting...');
  const [loading, setLoading] = useState(true);

  const reverseGeocode = async (lat: number, lon: number) => {
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10&addressdetails=1`,
        { headers: { 'User-Agent': 'davabharti-location' } }
      );
      const data = await res.json();
      const city =
        data?.address?.city ||
        data?.address?.town ||
        data?.address?.village ||
        data?.address?.suburb ||
        data?.address?.state_district ||
        data?.address?.state ||
        'Unknown area';
      setLocation(city);
    } catch (err) {
      console.error('Reverse geocode failed:', err);
      setLocation('Location not found');
    } finally {
      setLoading(false);
    }
  };

  const detectLocation = () => {
    if (!navigator.geolocation) {
      setLocation('Not supported');
      setLoading(false);
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        reverseGeocode(pos.coords.latitude, pos.coords.longitude);
      },
      (err) => {
        console.error('Location error:', err);
        if (err.code === 1) setLocation('Permission denied');
        else setLocation('Unable to get location');
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  useEffect(() => {
    detectLocation();
  }, []);

  return (
    <div className="flex items-center gap-2 bg-gray-100 px-3 py-2 rounded-md w-48 sm:w-64 border border-gray-300">
      <IoLocation className="text-gray-600 cursor-pointer text-xl" />
      <input
        type="text"
        readOnly
        value={loading ? 'Detecting location...' : location}
        onClick={detectLocation}
        className="flex-1 outline-none bg-transparent text-sm placeholder-gray-500 cursor-pointer"
      />
      <MdOutlineMyLocation
        className={`text-gray-600 cursor-pointer text-xl ${loading ? 'animate-spin' : ''}`}
        onClick={detectLocation}
      />
    </div>
  );
}
