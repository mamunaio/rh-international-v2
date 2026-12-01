import TeamProfile from "@/components/TeamProfile";

const profile = {
  name: "Fahim Hasan",
  role: "Operations Manager",
  bio: "Fahim oversees our daily operations, ensuring that all our internal processes and client deliverables run smoothly, efficiently, and on schedule.",
  photo: "/images/team/Fahim-Hasan.jpeg",
  photoPosition: "center 10%",
  expertise: ["Operations Management","Process Optimization","Client Relations"],
  email: "fahim@rhinternationalsc.com",
  website: "/",
  linkedin: "https://www.linkedin.com/in/fahim-hasan003",
  contactCard: "BEGIN:VCARD\nVERSION:3.0\nN:Hasan;Fahim;;;\nFN:Fahim Hasan\nORG:RH International\nTITLE:Operations Manager\nEMAIL;TYPE=INTERNET:fahim@rhinternationalsc.com\nURL:https://www.linkedin.com/in/fahim-hasan003\nEND:VCARD",
  contactFilename: "Fahim_Hasan.vcf",
};

export default function ProfilePage() {
  return <TeamProfile profile={profile} />;
}
