export type StaffMember = {
  role: string;
  name: string;
  bio: string;
  country: string;
  photo?: string;
  photoHover?: string;
};

export const STAFF: StaffMember[] = [
  {
    role: "General Manager",
    name: "Nazir Gichibekov",
    bio: "Manages the club off the ice and plays at centre as #7.",
    country: "Russia",
    photo: "/players/gichibekov_n.avif",
    photoHover: "/players/gichibekov_h.avif",
  },
  {
    role: "Assistant Head Coach",
    name: "Claes Andreas Hammarfalk",
    bio: "Focuses on defence, special teams and video analysis.",
    country: "Sweden",
  },
  {
    role: "Head Coach",
    name: "Ivan Sidorenko",
    bio: "Runs practices, sets the lines and develops the team’s playing system.",
    country: "Russia",
  },
];
