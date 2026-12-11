export interface Member {
  name: string;
  fullName: string;
  instrument: string;
  image: string;
}

const members: Array<Member> = [
  {
    name: "Metalych",
    fullName: "Michael Shliapochny",
    instrument: "Lead Guitar and Vocals",
    image:
      "https://res.cloudinary.com/dqvimfd8b/image/upload/e_improve,w_640,h_960,c_thumb,f_auto,q_auto/v1692945089/strident/prod/members/Misha-Japara.jpg",
  },
  {
    name: "Yaniv",
    fullName: "Yaniv Alkalay",
    instrument: "Guitar",
    image:
      "https://res.cloudinary.com/dqvimfd8b/image/upload/e_improve,w_640,h_960,c_thumb,f_auto,q_auto/v1692945089/strident/prod/members/Yaniv-Sofia.jpg",
  },
  {
    name: "Artem",
    fullName: "Artem Apekishev",
    instrument: "Bass Guitar",
    image:
      "https://res.cloudinary.com/dqvimfd8b/image/upload/e_improve,w_640,h_960,c_thumb,f_auto,q_auto/v1692945089/strident/prod/members/Artem-Sofia.jpg",
  },
  {
    name: "Andrey",
    fullName: "Andrey Galchevski",
    instrument: "Drums",
    image:
      "https://res.cloudinary.com/dqvimfd8b/image/upload/e_improve,w_640,h_960,c_thumb,f_auto,q_auto/v1692945089/strident/prod/members/Andrey-Sofia.jpg",
  },
];

export default members;
