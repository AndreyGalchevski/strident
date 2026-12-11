export interface Album {
  name: string;
  url: string;
  spotifyUrl: string;
  bandcampUrl?: string;
  year: number;
  releaseType: "Studio Album" | "Live Album";
  label?: string;
  description: string;
}

const albums: Album[] = [
  {
    name: "Budapest Never Sleeps",
    url: "https://open.spotify.com/embed/album/3YNN7pCpybkk0yNPHS6jk4",
    spotifyUrl: "https://open.spotify.com/album/3YNN7pCpybkk0yNPHS6jk4",
    year: 2024,
    releaseType: "Live Album",
    description:
      "Raw live thrash metal energy captured on stage during Strident's European tour in Budapest.",
  },
  {
    name: "Paranoia of the Tyrant",
    url: "https://open.spotify.com/embed/album/24it76wRmx6A2p3e3QxUBB",
    spotifyUrl: "https://open.spotify.com/album/24it76wRmx6A2p3e3QxUBB",
    year: 2023,
    releaseType: "Studio Album",
    description:
      "Strident's third full-length studio album, recorded with Michael Shliapochny on vocals and lead guitar alongside Yaniv Alkalay, Artem Apekishev, and Andrey Galchevski.",
  },
  {
    name: "March Of Plague",
    url: "https://open.spotify.com/embed/album/4FwG4KugWjQTZRD1XMa8mF",
    spotifyUrl: "https://open.spotify.com/album/4FwG4KugWjQTZRD1XMa8mF",
    bandcampUrl: "https://stridentthrash.bandcamp.com/album/march-of-plague",
    year: 2019,
    releaseType: "Studio Album",
    label: "Punishment 18 Records",
    description:
      "Strident's second studio LP released worldwide through Italian label Punishment 18 Records, blending modern production with relentless old-school thrash.",
  },
  {
    name: "On The Aim",
    url: "https://open.spotify.com/embed/album/4RiZswPC9GGlXOHn188XjS",
    spotifyUrl: "https://open.spotify.com/album/4RiZswPC9GGlXOHn188XjS",
    bandcampUrl: "https://stridentthrash.bandcamp.com/album/on-the-aim",
    year: 2010,
    releaseType: "Studio Album",
    description:
      "Strident's 2010 debut full-length album introducing the band's ferocious mix of Teutonic and Bay Area thrash metal.",
  },
];

export default albums;
