import TeamProfile from "@/components/TeamProfile";

const profile = {
  name: "Sheikh Fozle Rabby",
  role: "Office Executive",
  bio: "Rabby is the backbone of our office management. He brings precision and dedication to our daily administrative tasks, ensuring a productive environment for everyone.",
  photo: "/images/team/MD.Fozle Rabbi.jpeg",
  photoPosition: "center 15%",
  expertise: ["Office Administration","Team Support","Workflow Management"],
  email: "Sheikfazlerabbi101@gmail.com",
  website: "/",
  linkedin: "https://www.linkedin.com/company/113504182",
  linkedinLabel: "Company LinkedIn",
  contactCard: "BEGIN:VCARD\nVERSION:3.0\nN:Rabby;Sheikh Fozle;;;\nFN:Sheikh Fozle Rabby\nORG:RH International\nTITLE:Office Executive\nEMAIL;TYPE=INTERNET:Sheikfazlerabbi101@gmail.com\nURL:https://rhinternationalsc.com\nEND:VCARD",
  contactFilename: "Sheikh_Fozle_Rabby.vcf",
};

export default function ProfilePage() {
  return <TeamProfile profile={profile} />;
}
