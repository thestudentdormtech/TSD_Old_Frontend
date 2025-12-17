// src/data/testimonialsData.ts
export interface Testimonial {
  name: string;
  course?: string;
  university?: string;
  role: string;
  feedback: string;
  avatar: string;
}

export const testimonials: Testimonial[] = [
  {
    name: "Anonymous",
    role: "Student",
    feedback: "There are many important resources/information a student might need especially if they are new to the country.",
    course: "MSc Molecular Biology and Biotechnology",
    university: "United Arab Emirates University",
    avatar: "/icons/female.jpg",
  },
  {
    name: "Minnath Hasheer",
    course: "BSc Cyber Security",
    university: "Canadian University Dubai",
    role: "Student",
    feedback: "I like that it's a website that would help both students who are moving to Dubai from another emirate or another country alike.",
    avatar: "/icons/female.jpg",
  },
  {
    name: "Samit Nikhil Gujare",
    course: "BSc Computer science ",
    university: "Heriot Watt University Dubai",
    role: "Student",
    feedback: "It’s made by students/alumni instead of faculty/staff.",
    avatar: "/icons/male.jpg",
  },
  {
    name: "Devika Aneesh",
    course: "MSc Psychology",
    university: "University Of Bolton Academic Centre RAK",
    role: "Student",
    feedback: "I love that it's student oriented. Everything a student needs in one place. Makes life so much easier.",
    avatar: "/icons/female.jpg",
  },
  
];
