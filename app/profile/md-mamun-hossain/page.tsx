import TeamProfile from "@/components/TeamProfile";

const profile = {
  name: "Md Mamun Hossain",
  role: "Chief Technology Officer (CTO)",
  bio: "As the Chief Technology Officer at RH International Sourcing Center, Mamun drives the digital strategy across the company’s global operations. Working closely with the executive team, he ensures all technology initiatives perfectly align with broader business goals, from government tenders to travel consultation and procurement. He oversees the architecture of the company’s digital platforms and performance-tracking systems, enabling data-driven decisions that strengthen international service delivery.",
  photo: "/images/team/mamun-hossain-headshot.jpg",
  photoPosition: "center",
  expertise: ["Digital Strategy","IT Operations","Enterprise Architecture"],
  email: "mamun@rhinternationalsc.com",
  website: "https://rhinternationalsc.com/profile/md-mamun-hossain",
  linkedin: "https://www.linkedin.com/in/mdmamunhossain-webdev/",
  contactCard: "BEGIN:VCARD\nVERSION:3.0\nN:Hossain;Md Mamun;;;\nFN:Md Mamun Hossain\nORG:RH International\nTITLE:Chief Technology Officer (CTO)\nEMAIL;TYPE=INTERNET:mamun@rhinternationalsc.com\nURL:https://rhinternationalsc.com/profile/md-mamun-hossain\nEND:VCARD",
  contactFilename: "Md_Mamun_Hossain.vcf",
};

export default function ProfilePage() {
  return <TeamProfile profile={profile} />;
}
