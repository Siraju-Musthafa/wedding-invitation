// Update all wedding details here. Do not edit each component separately.
const WEDDING = {
  groom: "Shamil",
  bride: "Fathima",

  // Use local time in this format, e.g. "2027-02-14T10:00:00+05:30"
  date: "",
  dateLabel: "Date to be announced",
  hijriDate: "",

  nikah: {
    title: "Nikah Ceremony",
    dateLabel: "Wedding day",
    time: "10:00 AM",
    venue: "Venue to be announced",
  },
  reception: {
    title: "Wedding Reception",
    dateLabel: "Wedding day",
    time: "07:00 PM",
    venue: "Venue to be announced",
  },

  venueName: "Venue to be announced",
  venueAddress: "Add the complete wedding venue address here",
  mapUrl: "", // Paste a Google Maps directions URL here.

  // WhatsApp number with country code, digits only. Example: 919876543210
  whatsapp: "",

  // Put your own files in public/images/
  heroBackground: "/images/wedding-background.jpg",
  venueImage: "/images/venue.jpg",
  coupleImage: "/images/couple.jpg",

  dressColors: [
    { name: "Champagne", hex: "#d9c4a2" },
    { name: "Sage", hex: "#92977c" },
    { name: "Ivory", hex: "#f1eadc" },
    { name: "Mocha", hex: "#806956" },
    { name: "Dusty Rose", hex: "#bd9290" },
  ],
};

export default WEDDING;