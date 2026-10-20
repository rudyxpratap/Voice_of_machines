import TimeZoomTimeline from "./TimeZoomTimeline";

const apolloData = [
  {
    year: "1969",
    title: "Launch",
    assetUrl: "/Cover_page.jpg",
    depth: 10,
  },
  {
    year: "1969",
    title: "Trans-Lunar Coast",
    assetUrl: "/Page1.jpg",
    depth: 20,
  },
  {
    year: "1969",
    title: "Lunar Orbit",
    assetUrl: "/Page3.jpg",
    depth: 30,
  },
  {
    year: "1969",
    title: "Lunar Landing",
    assetUrl: "/Page4.jpg",
    depth: 40,
  },
  {
    year: "1969",
    title: "Moonwalk",
    assetUrl: "/Page5.jpg",
    depth: 50,
  },
  {
    year: "1969",
    title: "Reentry",
    assetUrl: "/bg_img2.webp",
    depth: 60,
  },
  {
    year: "1969",
    title: "Splashdown",
    assetUrl: "/ghibli.mp4",
    depth: 70,
  },
];

export default function ApolloMission() {
  return <TimeZoomTimeline missionData={apolloData} />;
}
