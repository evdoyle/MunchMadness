"use client";
import { useState } from "react";

export default function Home() {
  const [addressText, setAddressText] = useState("");
  const [restData, setRestData] = useState(null);

  async function fetchRestaurants() {
    const { Place, SearchNearbyRankPreference } =
      await google.maps.importLibrary("places");
    let center = { lat: -34, lng: 151 };
    let radius = 2000;
    const request = {
      fields: ["displayName"],
      locationRestriction: {
        center,
        radius,
      },
      includedPrimaryTypes: [],
      maxResultCount: 16,
      rankPreference: SearchNearbyRankPreference.POPULARITY,
    };
    const { places } = await Place.searchNearby(request);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div className="flex flex-col items-center gap-6 text-center sm:items-start sm:text-left">
          <input
            type="text"
            placeholder="Enter your address"
            className="max-w-md text-lg leading-8 text-zinc-600 dark:text-zinc-400 border border-zinc-300 dark:border-zinc-600 rounded px-3 py-2"
          />
          <button onClick={fetchRestaurants}>Create Bracket</button>
        </div>
      </main>
    </div>
  );
}
