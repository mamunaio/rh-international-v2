import TeamProfile from "@/components/TeamProfile";

const profile = {
  name: "MD ABU SAMA KIAS",
  role: "CEO & Co-Founder",
  bio: "As the dynamic CEO & CO- FOUNDER of RH International, MD ABU SAMA KIAS leads with a philosophy centered on building trust through flawless execution. He is the driving force behind the company's global expansion and technological integration. Overseeing operations from complex government tenders to cutting-edge digital solutions, his innovative leadership ensures that clients worldwide receive nothing short of excellence.",
  photo: "/images/team/kias-portrait.png",
  photoPosition: "center 15%",
  expertise: ["Global Strategy","B2B Growth","Digital Innovation","Executive Leadership","Gov. Tenders"],
  email: "a.kias@rhinternationalsc.com",
  website: "/",
  linkedin: "https://www.linkedin.com/company/113504182",
  linkedinLabel: "Company LinkedIn",
  booking: "/booking?expert=abu-sama-kias",
  contactCard: "BEGIN:VCARD\nVERSION:3.0\nN:Kias;Md;Abu Sama;;\nFN:MD ABU SAMA KIAS\nORG:RH International\nTITLE:CEO & CO- FOUNDER\nEMAIL;TYPE=INTERNET:a.kias@rhinternationalsc.com\nURL:https://rhinternationalsc.com\nEND:VCARD",
  contactFilename: "MD_ABU_SAMA_KIAS.vcf",
};

export default function ProfilePage() {
  return <TeamProfile profile={profile} />;
}
