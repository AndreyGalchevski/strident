export interface Video {
  name: string;
  youtubeId: string;
  url: string;
  watchUrl: string;
  thumbnailUrl: string;
  description: string;
}

const rawVideos: Array<{
  name: string;
  youtubeId: string;
  description: string;
}> = [
  {
    name: "Strident - Raise up the Bass",
    youtubeId: "gxCwEjbU3Bw",
    description:
      "Official music video for 'Raise up the Bass' by Israeli thrash metal band Strident.",
  },
  {
    name: "SUMMER THRASH METAL BASH",
    youtubeId: "3-PSS-VVMlk",
    description:
      "Summer Thrash Metal Bash video by Israeli thrash metal band Strident.",
  },
  {
    name: "STRIDENT - Tour Documentary",
    youtubeId: "-idT0mTnQTg",
    description:
      "Official Strident tour documentary capturing the Israeli thrash metal band behind the scenes across European clubs and festivals.",
  },
  {
    name: "STRIDENT - Poserist (Official Lyric Video)",
    youtubeId: "IrBwc0HURh8",
    description:
      "Official lyric video for 'Poserist' by Israeli thrash metal band Strident.",
  },
  {
    name: "STRIDENT - War (Live At Woko Klub)",
    youtubeId: "FKdu9rHsrY0",
    description: "Live performance of 'War' by Strident recorded at Woko Klub.",
  },
  {
    name: "STRIDENT - No Faith No War (Official video)",
    youtubeId: "UkvlRmq62io",
    description:
      "Official music video for 'No Faith No War' by Israeli thrash metal band Strident.",
  },
  {
    name: "Be Metal",
    youtubeId: "o0-f8eKQsV8",
    description: "Official video for 'Be Metal' by Strident.",
  },
  {
    name: "Nuclear Winter",
    youtubeId: "3MpjGJpmG-Y",
    description: "Official video for 'Nuclear Winter' by Strident.",
  },
  {
    name: "Final Warhead Blast (Official Lyrics Video)",
    youtubeId: "QVKsHgdcT2M",
    description:
      "Official lyric video for 'Final Warhead Blast' by Israeli thrash metal band Strident.",
  },
  {
    name: "March Of Plague (Official Release)",
    youtubeId: "kRaTaPfQi8U",
    description: "Official release stream of 'March Of Plague' by Strident.",
  },
  {
    name: "Psycho Provocator",
    youtubeId: "599OBkitOYk",
    description: "Official video for 'Psycho Provocator' by Strident.",
  },
  {
    name: "Strident - Sick Irony",
    youtubeId: "S9JsQS9IkFw",
    description: "Official video for 'Sick Irony' by Strident.",
  },
  {
    name: "Strident - Hard-Bitten",
    youtubeId: "hcS-I-ECtNw",
    description: "Official video for 'Hard-Bitten' by Strident.",
  },
];

const videos: Array<Video> = rawVideos.map((v) => ({
  ...v,
  url: `https://www.youtube.com/embed/${v.youtubeId}`,
  watchUrl: `https://www.youtube.com/watch?v=${v.youtubeId}`,
  thumbnailUrl: `https://i.ytimg.com/vi/${v.youtubeId}/hqdefault.jpg`,
}));

export default videos;
