import { notFound } from "next/navigation";
import TeamProfile from "@/components/TeamProfile";

const profile = {
  name: "A.B.M. REZA ISLAM",
  role: "MANAGING DIRECTOR",
  bio: "As the visionary Managing Director of RH International, A.B.M. REZA ISLAM laid the foundation of our company with a focus on trust, excellence, and global service integration. His leadership continues to guide our strategic direction.",
  photo: "/images/abm-reza-v2.jpg",
  photoPosition: "center 10%",
  expertise: ["Visionary Leadership","Global Trade","Strategic Partnerships"],
  email: "abm@rhinternationalsc.com",
  website: "/",
  booking: "/booking?expert=abm-reza",
  contactCard: "BEGIN:VCARD\nVERSION:3.0\nN:Islam;A.B.M. Reza;;;\nFN:A.B.M. REZA ISLAM\nORG:RH International\nTITLE:Managing Director & Co-Founder\nEMAIL;TYPE=INTERNET:contact@rhinternationalsc.com\nURL:https://rhinternationalsc.com\nEND:VCARD",
  contactFilename: "ABM_Reza.vcf",
};

const isHidden = true;

export default function ProfilePage() {
  if (isHidden) notFound();
  return <TeamProfile profile={profile} />;
}
