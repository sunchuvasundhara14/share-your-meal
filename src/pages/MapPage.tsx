import { useEffect, useRef, useState } from "react";
import { useDonations } from "@/contexts/DonationContext";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Clock, Leaf, Drumstick, Users, MapPin, Navigation } from "lucide-react";
import { useCountdown } from "@/hooks/useCountdown";
import { useSearchParams, useNavigate } from "react-router-dom";
import { toast } from "@/hooks/use-toast";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix default marker icon
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});



const MapPage = () => {
  const { donations } = useDonations();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const trackingId = searchParams.get("tracking");
  
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const userMarkerRef = useRef<L.LayerGroup | null>(null);
  const routeLayerRef = useRef<L.Polyline | null>(null);
  
  const [userLocation, setUserLocation] = useState<[number, number] | null>(null);
  const [locationError, setLocationError] = useState<string | null>(null);
  const [vegOnly, setVegOnly] = useState(false);
  const [maxDistance, setMaxDistance] = useState("all");
  const markersRef = useRef<L.Marker[]>([]);
  const watchIdRef = useRef<number | null>(null);

  const trackingDonation = trackingId ? donations.find(d => d.id === trackingId) : null;

  const handleLocationClick = () => {
    if (!navigator.geolocation) {
      setLocationError("Geolocation is not supported by your browser");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        setUserLocation([latitude, longitude]);
        setLocationError(null);
        if (mapInstanceRef.current) {
          mapInstanceRef.current.setView([latitude, longitude], 14);
        }
      },
      (error) => {
        console.error("Error getting location:", error);
        setLocationError("Unable to retrieve your location");
      }
    );
  };

  // Tracking effect
  useEffect(() => {
    if (trackingId && navigator.geolocation) {
      toast({
        title: "Navigation Started",
        description: "Tracking your location in real-time.",
      });

      watchIdRef.current = navigator.geolocation.watchPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation([latitude, longitude]);
          
          if (trackingDonation) {
            const dist = calculateDistance(latitude, longitude, trackingDonation.lat, trackingDonation.lng);
            // Reached destination (50 meters = 0.05 km)
            if (dist <= 0.05) {
              if (watchIdRef.current !== null) {
                navigator.geolocation.clearWatch(watchIdRef.current);
              }
              toast({
                title: "Arrived!",
                description: "you have reached the location",
              });
              setTimeout(() => {
                navigate("/");
              }, 2000);
            }
          }
        },
        (error) => {
          console.error("Tracking error:", error);
          setLocationError("Unable to track your location");
        },
        { enableHighAccuracy: true }
      );

      return () => {
        if (watchIdRef.current !== null) {
          navigator.geolocation.clearWatch(watchIdRef.current);
        }
      };
    }
  }, [trackingId, trackingDonation, navigate]);

  // Calculate distance in km between two points
  const calculateDistance = (lat1: number, lon1: number, lat2: number, lon2: number) => {
    const R = 6371; // Radius of the earth in km
    const dLat = deg2rad(lat2 - lat1);
    const dLon = deg2rad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
      Math.sin(dLon / 2) * Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  const deg2rad = (deg: number) => {
    return deg * (Math.PI / 180);
  };

  const filtered = donations
    .filter((d) => {
      const isAvailable = d.status === "available";
      const created = new Date(d.createdAt).getTime();
      const expiryTime = created + d.expiryHours * 60 * 60 * 1000;
      const isNotExpired = Date.now() < expiryTime;
      return (isAvailable && isNotExpired) || d.id === trackingId;
    })
    .filter((d) => !vegOnly || d.isVeg)
    .filter((d) => {
      if (maxDistance === "all" || !userLocation) return true;
      const dist = calculateDistance(userLocation[0], userLocation[1], d.lat, d.lng);
      return dist <= parseInt(maxDistance);
    });

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current) return;

    // Default to Central Hyderabad (Hussain Sagar) if no user location
    const defaultLocation: [number, number] = [17.4239, 78.4738];
    const map = L.map(mapRef.current).setView(defaultLocation, 13);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© <a href="https://openstreetmap.org">OpenStreetMap</a>',
    }).addTo(map);

    mapInstanceRef.current = map;
    userMarkerRef.current = L.layerGroup().addTo(map);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
      userMarkerRef.current = null;
    };
  }, []);

  // Update map view when user location changes
  useEffect(() => {
    if (userLocation && mapInstanceRef.current && userMarkerRef.current) {
      userMarkerRef.current.clearLayers();

      // Let's add a circle for user location
      L.circle(userLocation, {
        color: '#34d399',
        fillColor: '#34d399',
        fillOpacity: 0.2,
        radius: trackingId ? 20 : 500
      }).addTo(userMarkerRef.current);

      L.marker(userLocation, {
        icon: L.divIcon({
          className: 'user-location-marker',
          html: `<div class="w-6 h-6 bg-primary rounded-full border-4 border-white shadow-lg animate-pulse"></div>`,
          iconSize: [24, 24]
        })
      }).addTo(userMarkerRef.current)
        .bindPopup("You are here");

      if (trackingId) {
        mapInstanceRef.current.setView(userLocation);
      }
    }
  }, [userLocation, trackingId]);

  // Handle Route display
  useEffect(() => {
    if (userLocation && trackingDonation && mapInstanceRef.current) {
      if (routeLayerRef.current) {
        routeLayerRef.current.remove();
      }
      
      const points: [number, number][] = [
        userLocation,
        [trackingDonation.lat, trackingDonation.lng]
      ];
      
      routeLayerRef.current = L.polyline(points, {
        color: '#3b82f6',
        weight: 6,
        opacity: 0.8,
        dashArray: '10, 10',
        lineJoin: 'round'
      }).addTo(mapInstanceRef.current);
      
      // Fitting bounds if it's the first time
      if (!watchIdRef.current) {
        mapInstanceRef.current.fitBounds(routeLayerRef.current.getBounds(), { padding: [50, 50] });
      }
    }
  }, [userLocation, trackingDonation]);

  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    markersRef.current.forEach((m) => m.remove());
    markersRef.current = [];

    filtered.forEach((d) => {
      const isBeingTracked = d.id === trackingId;
      const created = new Date(d.createdAt).getTime();
      const expiryTime = created + d.expiryHours * 60 * 60 * 1000;
      const isExpired = Date.now() > expiryTime;

      const marker = L.marker([d.lat, d.lng], {
        opacity: trackingId && !isBeingTracked ? 0.4 : 1
      }).addTo(map);
      
      const tooltipContent = `
        <div style="width:140px; text-align:center; padding: 4px;">
          <img src="${d.imageUrl}" alt="${d.foodName}" style="width:100%; height:70px; object-fit:cover; border-radius:4px; margin-bottom:4px"/>
          <div style="font-weight:bold; font-size:13px; color:#1f2937;">${d.foodName}</div>
          <div style="font-size:11px; color:#6b7280; margin-bottom:2px;">${d.address}</div>
          <div style="font-size:11px; font-weight:500;">${d.quantity} servings</div>
          ${isBeingTracked ? '<div style="color:#3b82f6; font-weight:bold; font-size:10px; margin-top:4px;">DESTINATION</div>' : ''}
        </div>
      `;
      marker.bindTooltip(tooltipContent, {
        direction: 'top',
        offset: [0, -10],
        opacity: 0.9,
        permanent: isBeingTracked
      });

      const container = document.createElement("div");
      container.innerHTML = `
        <div style="min-width:200px">
          <img src="${d.imageUrl}" alt="${d.foodName}" style="width:100%;height:100px;object-fit:cover;border-radius:6px;margin-bottom:8px"/>
          <strong style="font-size:16px">${d.foodName}</strong><br/>
          <div style="color:#4b5563; margin: 4px 0;">
            <svg style="display:inline; width:12px; height:12px; margin-right:4px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
            ${d.address}
          </div>
          <span style="font-size:13px">${d.quantity} servings · ${d.isVeg ? "🌱 Veg" : "🍗 Non-Veg"}</span>
          ${isBeingTracked ? '<div style="margin-top:8px; color:#3b82f6; font-weight:bold; display:flex; items-center; gap:2px"><svg style="width:14px; height:14px" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 12l2-2 4 4 10-10"></path></svg>Tracking this donation</div>' : ''}
        </div>
      `;
      marker.bindPopup(container);
      markersRef.current.push(marker);
    });
  }, [filtered, trackingId]);

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            {trackingId ? "Navigation" : "Map View"}
          </h1>
          <p className="mt-2 text-muted-foreground">
            {trackingId 
              ? `Heading to ${trackingDonation?.foodName || 'donation location'}` 
              : "Find food donations near you on the map"}
          </p>
        </div>
        
        {trackingId && (
          <button 
            onClick={() => navigate("/map")}
            className="flex items-center gap-2 text-sm text-primary hover:underline"
          >
            Exit Navigation
          </button>
        )}
      </div>

      {!trackingId && (
        <div className="mb-4 flex flex-col gap-4 rounded-xl border bg-card p-4 shadow-card md:flex-row md:items-center">
          <div className="flex items-center gap-2">
            <Switch checked={vegOnly} onCheckedChange={setVegOnly} />
            <Label>Veg Only</Label>
          </div>
          <Select value={maxDistance} onValueChange={setMaxDistance}>
            <SelectTrigger className="w-36">
              <SelectValue placeholder="Distance" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Distances</SelectItem>
              <SelectItem value="1">Within 1 km</SelectItem>
              <SelectItem value="5">Within 5 km</SelectItem>
              <SelectItem value="10">Within 10 km</SelectItem>
            </SelectContent>
          </Select>

          <button
            onClick={handleLocationClick}
            className="inline-flex items-center justify-center gap-2 rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50"
          >
            <MapPin className="h-4 w-4" />
            Use My Location
          </button>

          {locationError && <span className="text-sm text-destructive">{locationError}</span>}

          <Badge variant="secondary" className="ml-auto">{filtered.length} donations found</Badge>
        </div>
      )}

      {trackingId && (
        <div className="mb-4 rounded-xl border bg-primary/5 p-4 flex items-center gap-4">
          <div className="bg-primary/10 p-3 rounded-full">
            <Navigation className="h-6 w-6 text-primary animate-bounce" />
          </div>
          <div>
            <h3 className="font-semibold">Live Tracking Active</h3>
            <p className="text-sm text-muted-foreground">
              Please travel to: {trackingDonation?.address}
            </p>
          </div>
        </div>
      )}

      <div className="overflow-hidden rounded-xl border shadow-card">
        <div ref={mapRef} className="h-[500px] w-full md:h-[600px]" />
      </div>
      
      <style>{`
        .user-location-marker {
          display: flex;
          align-items: center;
          justify-content: center;
        }
      `}</style>
    </div>
  );
};

export default MapPage;
