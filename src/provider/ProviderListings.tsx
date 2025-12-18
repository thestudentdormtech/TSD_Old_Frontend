// src/provider/ProviderListings.tsx
import {
  getLoggedInEmail,
  getProviderProfileByEmail,
  getListingsForProviderEmail,
  PLAN_RULES,
} from "./mock/providerData";

export default function ProviderListings() {
  const email = getLoggedInEmail();
  const provider = getProviderProfileByEmail(email);
  const listings = getListingsForProviderEmail(email);

  if (!provider) {
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-2">My Listings</h1>
        <p className="text-gray-600">
          No provider profile found for this account. Use provider1/2/3@tsd.com.
        </p>
      </div>
    );
  }

  const rules = PLAN_RULES[provider.planType];
  const overLimit = listings.length > rules.maxListings;

  return (
    <div className="p-2">
      <div className="bg-white rounded-2xl shadow p-6 mb-6">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">My Listings</h1>
            <p className="text-gray-600 mt-1">
              Provider: <span className="font-medium">{provider.providerName}</span>{" "}
              • Plan: <span className="font-semibold">{provider.planType}</span>
            </p>
          </div>

          <div className="text-right">
            <div className="text-sm text-gray-600">Listings</div>
            <div className="text-2xl font-bold">
              {listings.length}
              <span className="text-sm text-gray-500 font-medium">
                {" "}
                / {rules.maxListings}
              </span>
            </div>
          </div>
        </div>

        {overLimit && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 text-red-700 text-sm">
            You currently have {listings.length} listings, but your plan allows only{" "}
            {rules.maxListings}. (Mock data can exceed; in production you’d restrict creation.)
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {listings.map((l) => {
          const allowedPhotos = l.photos.slice(0, rules.maxPhotos);
          return (
            <div key={l.id} className="bg-white rounded-2xl shadow overflow-hidden">
              <div className="relative">
                <img
                  src={allowedPhotos[0]}
                  alt={l.listingTitle}
                  className="w-full h-52 object-cover"
                />
                <div className="absolute top-3 left-3 flex gap-2">
                  <span className="text-xs font-semibold px-3 py-1 rounded-full bg-blue-600 text-white">
                    {l.planType}
                  </span>
                  {l.highlightAddon && (
                    <span className="text-xs font-semibold px-3 py-1 rounded-full bg-orange-500 text-white">
                      Highlight
                    </span>
                  )}
                </div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold">{l.listingTitle}</h3>
                <p className="text-gray-600 text-sm mt-1">
                  {l.area}, {l.city} • {l.listingType} • {l.occupancy}
                </p>

                <div className="grid grid-cols-2 gap-3 mt-4 text-sm">
                  <div className="p-3 rounded-xl bg-gray-50">
                    <div className="text-gray-500">Price / month</div>
                    <div className="font-semibold">AED {l.basePrice}</div>
                  </div>
                  <div className="p-3 rounded-xl bg-gray-50">
                    <div className="text-gray-500">Room size</div>
                    <div className="font-semibold">{l.roomSize} m²</div>
                  </div>
                </div>

                <div className="mt-4 text-sm text-gray-700">
                  <div className="font-semibold mb-1">Photos shown (plan rule)</div>
                  <div className="text-gray-600">
                    Showing {allowedPhotos.length} photo(s). Plan limit: {rules.maxPhotos}.
                  </div>

                  {allowedPhotos.length > 1 && (
                    <div className="flex gap-2 mt-3">
                      {allowedPhotos.slice(0, 4).map((p, idx) => (
                        <img
                          key={idx}
                          src={p}
                          alt={`thumb-${idx}`}
                          className="w-14 h-14 object-cover rounded-lg border"
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-5 text-xs text-gray-500">
                  Created: {l.createdAt}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {listings.length === 0 && (
        <div className="bg-white rounded-2xl shadow p-6">
          <p className="text-gray-600">No listings found for this provider.</p>
        </div>
      )}
    </div>
  );
}
