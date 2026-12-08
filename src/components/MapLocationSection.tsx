import { useEffect, useRef, useState } from 'react';
import {
  AdvancedMarker,
  APILoadingStatus,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  Pin,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  useMap,
  useMapsLibrary,
} from '@vis.gl/react-google-maps';
import { ExternalLink, Mail, MapPin, Navigation, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  SERVICE_ZONES,
  type ServiceZone,
} from '../data/fleet';

const GOOGLE_MAPS_API_KEY =
  import.meta.env.VITE_GOOGLE_MAPS_API_KEY?.trim() ?? '';

interface ResolvedZone {
  zone: ServiceZone;
  placeId: string;
  displayName: string;
  formattedAddress: string;
  position: google.maps.LatLngLiteral;
}

interface CustomPin {
  displayName: string;
  formattedAddress: string;
  position: google.maps.LatLngLiteral;
}

function DoorstepAutocomplete({
  onSelectPlace,
}: {
  onSelectPlace: (pin: CustomPin) => void;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const containerRef = useRef<HTMLDivElement>(null);
  const onSelectRef = useRef(onSelectPlace);
  onSelectRef.current = onSelectPlace;

  useEffect(() => {
    if (!placesLib || !containerRef.current) return;

    const autocomplete = new placesLib.PlaceAutocompleteElement();
    autocomplete.style.width = '100%';
    containerRef.current.appendChild(autocomplete);

    const handleSelect = (ev: Event) => {
      const event = ev as google.maps.places.PlacePredictionSelectEvent;
      const place = event.placePrediction.toPlace();
      void place
        .fetchFields({
          fields: ['displayName', 'formattedAddress', 'location', 'viewport'],
        })
        .then(() => {
          if (!place.location) return;
          const pos = {
            lat: place.location.lat(),
            lng: place.location.lng(),
          };
          if (map) {
            if (place.viewport) {
              map.fitBounds(place.viewport);
            } else {
              map.panTo(pos);
              map.setZoom(14);
            }
          }
          onSelectRef.current({
            displayName: place.displayName ?? 'Selected Pickup Point',
            formattedAddress: place.formattedAddress ?? 'Delhi NCR',
            position: pos,
          });
        })
        .catch((err: unknown) => {
          console.error('Place details fetch failed:', err);
        });
    };

    autocomplete.addEventListener('gmp-select', handleSelect);

    return () => {
      autocomplete.removeEventListener('gmp-select', handleSelect);
      if (containerRef.current) {
        containerRef.current.innerHTML = '';
      }
    };
  }, [map, placesLib]);

  return (
    <div
      ref={containerRef}
      className="w-full rounded-lg border border-neutral-300 bg-white overflow-hidden min-h-[44px]"
    />
  );
}

function ZoneMarker({
  item,
  isSelected,
  onSelect,
}: {
  item: ResolvedZone;
  isSelected: boolean;
  onSelect: (item: ResolvedZone) => void;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={item.position}
        title={item.displayName}
        onClick={() => onSelect(item)}
      >
        <Pin
          background={
            item.zone.isPrimaryHub || isSelected ? '#DC2626' : '#09090B'
          }
          borderColor="#FFFFFF"
          glyphColor="#FFFFFF"
          scale={item.zone.isPrimaryHub ? 1.25 : isSelected ? 1.15 : 1}
        />
      </AdvancedMarker>

      {isSelected && marker && (
        <InfoWindow anchor={marker} maxWidth={260}>
          <div className="p-1 space-y-1 text-[#09090B]">
            <div className="font-display font-bold text-sm">
              {item.zone.isPrimaryHub
                ? BUSINESS_INFO.primaryHubName
                : item.zone.name}
            </div>
            <div className="text-xs text-neutral-600">
              {item.formattedAddress}
            </div>
            <div className="text-xs font-mono font-semibold text-[#DC2626]">
              {item.zone.etaText}
            </div>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function InteractiveGoogleMapCanvas({
  selectedZoneId,
  customPin,
  onResolvedZones,
  onSelectZone,
  onSelectCustomPin,
}: {
  selectedZoneId: string;
  customPin: CustomPin | null;
  onResolvedZones: (zones: ResolvedZone[]) => void;
  onSelectZone: (zoneId: string) => void;
  onSelectCustomPin: (pin: CustomPin | null) => void;
}) {
  const map = useMap();
  const placesLib = useMapsLibrary('places');
  const coreLib = useMapsLibrary('core');
  const apiStatus = useApiLoadingStatus();

  const [resolvedZones, setResolvedZones] = useState<ResolvedZone[]>([]);
  const [customMarkerRef, customMarker] = useAdvancedMarkerRef();
  const [mapFailed, setMapFailed] = useState(false);

  const fetchedRef = useRef(false);
  const onResolvedRef = useRef(onResolvedZones);
  onResolvedRef.current = onResolvedZones;

  useEffect(() => {
    if (
      apiStatus === APILoadingStatus.FAILED ||
      apiStatus === APILoadingStatus.AUTH_FAILURE
    ) {
      setMapFailed(true);
    }
  }, [apiStatus]);

  useEffect(() => {
    if (!placesLib || !coreLib || fetchedRef.current) return;
    fetchedRef.current = true;
    let cancelled = false;

    const loadZones = async () => {
      try {
        const results = await Promise.all(
          SERVICE_ZONES.map(async (zone) => {
            const { places } = await placesLib.Place.searchByText({
              textQuery: zone.searchQuery,
              fields: ['id', 'displayName', 'formattedAddress', 'location'],
              maxResultCount: 1,
              region: 'in',
              language: 'en',
            });
            const place = places?.[0];
            if (!place?.location) return null;
            return {
              zone,
              placeId: place.id ?? zone.id,
              displayName: place.displayName ?? zone.name,
              formattedAddress: place.formattedAddress ?? zone.coverageNote,
              position: {
                lat: place.location.lat(),
                lng: place.location.lng(),
              },
            } satisfies ResolvedZone;
          })
        );

        if (cancelled) return;
        const valid = results.filter((r): r is ResolvedZone => r !== null);
        if (valid.length > 0) {
          setResolvedZones(valid);
          onResolvedRef.current(valid);

          const primaryHub =
            valid.find((item) => item.zone.isPrimaryHub) ?? valid[0];
          if (map && primaryHub) {
            map.panTo(primaryHub.position);
            map.setZoom(14);
          }
        }
      } catch (err) {
        console.error('Failed to resolve Aarza Square 1 & NCR zones:', err);
      }
    };

    void loadZones();
    return () => {
      cancelled = true;
    };
  }, [placesLib, coreLib, map]);

  useEffect(() => {
    if (!map || customPin) return;
    const match = resolvedZones.find((z) => z.zone.id === selectedZoneId);
    if (match) {
      map.panTo(match.position);
      map.setZoom(match.zone.isPrimaryHub ? 15 : 13);
    }
  }, [map, selectedZoneId, resolvedZones, customPin]);

  if (mapFailed) {
    return <FallbackEmbedMap selectedZoneId={selectedZoneId} />;
  }

  return (
    <div className="relative w-full h-full">
      <div className="absolute top-3 left-3 right-3 z-10 max-w-sm">
        <DoorstepAutocomplete onSelectPlace={onSelectCustomPin} />
      </div>

      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={{ lat: 28.6095, lng: 77.4295 }}
        defaultZoom={14}
        gestureHandling="greedy"
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        className="w-full h-full"
      >
        {resolvedZones.map((item) => (
          <ZoneMarker
            key={item.placeId}
            item={item}
            isSelected={item.zone.id === selectedZoneId && !customPin}
            onSelect={(selected) => {
              onSelectCustomPin(null);
              onSelectZone(selected.zone.id);
            }}
          />
        ))}

        {customPin && (
          <>
            <AdvancedMarker
              ref={customMarkerRef}
              position={customPin.position}
              title={customPin.displayName}
            >
              <Pin
                background="#DC2626"
                borderColor="#7F1D1D"
                glyphColor="#FFFFFF"
                scale={1.25}
              />
            </AdvancedMarker>
            {customMarker && (
              <InfoWindow
                anchor={customMarker}
                maxWidth={250}
                onCloseClick={() => onSelectCustomPin(null)}
              >
                <div className="p-1 space-y-1 text-[#09090B]">
                  <div className="font-display font-bold text-sm">
                    {customPin.displayName}
                  </div>
                  <div className="text-xs text-neutral-600">
                    {customPin.formattedAddress}
                  </div>
                </div>
              </InfoWindow>
            )}
          </>
        )}
      </GoogleMap>
    </div>
  );
}

function FallbackEmbedMap({ selectedZoneId }: { selectedZoneId: string }) {
  const activeZone =
    SERVICE_ZONES.find((z) => z.id === selectedZoneId) ?? SERVICE_ZONES[0];
  const mapQuery = encodeURIComponent(activeZone.searchQuery);
  const zoomLevel = activeZone.isPrimaryHub ? 16 : 13;

  return (
    <div className="relative w-full h-full bg-neutral-100">
      <iframe
        title={`Google Map for ${activeZone.name}`}
        src={`https://www.google.com/maps/embed?origin=mfe&pb=!1m3!2m1!1s${mapQuery}!6i${zoomLevel}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="w-full h-full border-0"
      />
      <div className="absolute bottom-3 left-3 right-3 sm:right-auto bg-[#09090B]/95 text-white px-4 py-3 rounded-lg border border-white/15 shadow-lg flex items-center justify-between gap-4 max-w-md">
        <div className="min-w-0">
          <div className="text-[11px] font-semibold text-[#DC2626]">
            {activeZone.isPrimaryHub ? 'Primary Pickup Hub' : 'Delivery Zone'}
          </div>
          <div className="font-display text-sm font-bold truncate">
            {activeZone.name}
          </div>
          <div className="text-xs text-neutral-300 truncate">
            {activeZone.coverageNote}
          </div>
        </div>
        <a
          href={`https://www.google.com/maps/search/?api=1&query=${mapQuery}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold bg-[#DC2626] hover:bg-[#B91C1C] text-white rounded-md shrink-0 whitespace-nowrap"
        >
          <span>Directions</span>
          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function MapLocationSection() {
  const [selectedZoneId, setSelectedZoneId] = useState(SERVICE_ZONES[0].id);
  const [customPin, setCustomPin] = useState<CustomPin | null>(null);
  const [resolvedZones, setResolvedZones] = useState<ResolvedZone[]>([]);

  const activeZone =
    SERVICE_ZONES.find((z) => z.id === selectedZoneId) ?? SERVICE_ZONES[0];
  const resolvedMatch = resolvedZones.find(
    (item) => item.zone.id === activeZone.id
  );

  const selectedAddress = customPin
    ? customPin.formattedAddress
    : resolvedMatch?.formattedAddress ?? activeZone.coverageNote;

  const whatsappBookingMessage = `Hi Elite Carz! I want to book a car. Pickup / Delivery location: ${
    customPin ? customPin.displayName : activeZone.name
  } (${selectedAddress}).`;

  const directionsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    customPin ? customPin.formattedAddress : activeZone.searchQuery
  )}`;

  return (
    <section
      id="map"
      className="py-14 sm:py-18 bg-[#FAFAFA] border-t border-neutral-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-display text-2xl sm:text-4xl font-bold tracking-tight text-[#09090B] [text-wrap:balance]">
              Visit Aarza Square 1 Hub or Request NCR Doorstep Delivery
            </h2>
            <p className="text-sm sm:text-base text-neutral-600">
              Main pickup point:{' '}
              <strong className="text-[#09090B]">
                {BUSINESS_INFO.primaryHubAddress}
              </strong>
              . Click any zone below to inspect coverage or launch directions.
            </p>
          </div>

          <a
            href={directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white bg-[#09090B] hover:bg-[#DC2626] rounded-lg transition-colors whitespace-nowrap self-start lg:self-auto"
          >
            <Navigation className="w-4 h-4" aria-hidden="true" />
            <span>Open Aarza Square 1 in Maps</span>
          </a>
        </div>

        {/* 2-Column Split: Zone Selector & Direct Contact (Left) + Map (Right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            {/* Zone List */}
            <div className="space-y-2.5">
              <div className="text-xs font-semibold text-neutral-500">
                Hub &amp; Delivery Coverage Zones
              </div>

              <div className="space-y-2">
                {SERVICE_ZONES.map((zone) => {
                  const isActive = zone.id === selectedZoneId && !customPin;
                  const resolved = resolvedZones.find(
                    (r) => r.zone.id === zone.id
                  );

                  return (
                    <button
                      key={zone.id}
                      type="button"
                      onClick={() => {
                        setCustomPin(null);
                        setSelectedZoneId(zone.id);
                      }}
                      className={`w-full text-left p-3.5 rounded-xl border flex items-start justify-between gap-3 transition-colors cursor-pointer ${
                        isActive
                          ? 'border-[#DC2626] bg-red-50/60'
                          : 'border-neutral-200 bg-white hover:border-neutral-400'
                      }`}
                    >
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <MapPin
                            className={`w-4 h-4 shrink-0 ${
                              isActive ? 'text-[#DC2626]' : 'text-neutral-500'
                            }`}
                            aria-hidden="true"
                          />
                          <span className="font-display font-bold text-sm text-[#09090B] truncate">
                            {zone.name}
                          </span>
                        </div>
                        <p className="text-xs text-neutral-600 pl-6 truncate">
                          {resolved?.formattedAddress ?? zone.coverageNote}
                        </p>
                      </div>

                      <span className="text-xs font-mono tabular-nums font-semibold text-[#DC2626] whitespace-nowrap shrink-0">
                        {zone.etaText}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Hub / Contact Card */}
            <div className="bg-[#09090B] text-white rounded-xl p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="text-xs font-semibold text-[#DC2626]">
                    {customPin
                      ? 'Custom Doorstep Pin Selected'
                      : activeZone.isPrimaryHub
                        ? 'Flagship Pickup Hub'
                        : 'Selected Delivery Zone'}
                  </div>
                  <div className="font-display text-lg font-bold">
                    {customPin ? customPin.displayName : activeZone.name}
                  </div>
                  <div className="text-xs text-neutral-300 leading-relaxed">
                    {selectedAddress}
                  </div>
                </div>
                <MapPin
                  className="w-5 h-5 text-[#DC2626] shrink-0"
                  aria-hidden="true"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <a
                  href={buildWhatsAppUrl(whatsappBookingMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs sm:text-sm font-semibold text-white bg-[#DC2626] hover:bg-[#B91C1C] rounded-lg transition-colors whitespace-nowrap"
                >
                  <span>WhatsApp {BUSINESS_INFO.rawPhone}</span>
                </a>

                <a
                  href={`tel:${BUSINESS_INFO.secondaryRawPhone}`}
                  className="inline-flex items-center justify-center gap-2 py-2.5 px-3 text-xs sm:text-sm font-semibold text-white bg-neutral-800 hover:bg-neutral-700 rounded-lg font-mono tabular-nums transition-colors whitespace-nowrap"
                >
                  <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.secondaryRawPhone}</span>
                </a>
              </div>

              <div className="pt-2 border-t border-neutral-800 flex flex-wrap items-center justify-between gap-2 text-xs text-neutral-400">
                <a
                  href={`mailto:${BUSINESS_INFO.email}`}
                  className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
                >
                  <Mail className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{BUSINESS_INFO.email}</span>
                </a>
                <span>Owner: {BUSINESS_INFO.ownerName}</span>
              </div>
            </div>
          </div>

          {/* Right Map Container */}
          <div className="lg:col-span-7 flex flex-col">
            <div className="relative w-full h-[420px] lg:h-full lg:min-h-[540px] rounded-xl overflow-hidden border border-neutral-200 bg-neutral-100">
              {GOOGLE_MAPS_API_KEY ? (
                <APIProvider
                  apiKey={GOOGLE_MAPS_API_KEY}
                  libraries={['places', 'marker']}
                  language="en"
                  region="IN"
                >
                  <InteractiveGoogleMapCanvas
                    selectedZoneId={selectedZoneId}
                    customPin={customPin}
                    onResolvedZones={setResolvedZones}
                    onSelectZone={setSelectedZoneId}
                    onSelectCustomPin={setCustomPin}
                  />
                </APIProvider>
              ) : (
                <FallbackEmbedMap selectedZoneId={selectedZoneId} />
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
