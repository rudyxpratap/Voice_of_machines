import TimeZoomTimeline from "./TimeZoomTimeline";

const voyagerData = [
  {
    year: "1977",
    title: "Launch",
    assetUrl: "/Page2.jpg",
    depth: 10,
  },
  {
    year: "1979",
    title: "Jupiter Encounter",
    assetUrl: "/Page9.jpg",
    depth: 20,
  },
  {
    year: "1980",
    title: "Saturn Flyby",
    assetUrl: "/Page10.jpg",
    depth: 30,
  },
  {
    year: "1990",
    title: "Pale Blue Dot",
    assetUrl: "/Page11.jpg",
    depth: 40,
  },
  {
    year: "2004",
    title: "Crossing the Termination Shock",
    assetUrl: "/Page6.jpg",
    depth: 50,
  },
  {
    year: "2012",
    title: "Interstellar Space",
    assetUrl: "/bg_img.webp",
    depth: 60,
  },
  {
    year: "2026",
    title: "Still Transmitting",
    assetUrl: "/Page8.jpg",
    depth: 70,
  },
];

export default function VoyagerMission() {
  return <TimeZoomTimeline missionData={voyagerData} />;
}
