import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

type TeamMember = {
  name: string
  role: string
  bio: string
  img: string
  linkedin?: string
}

const team: TeamMember[] = [
  {
    name: "John Nyambane",
    role: "Executive Director",
    bio: "John Nyambane is a sociologist and founder of Ethical Transformation Impact, working at the intersection of community development, sustainable agriculture and global health.",
    linkedin: "https://www.linkedin.com/in/ibane?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    img: "John.webp",
  },
  {
    name: "Danah Davis",
    role: "Global Strategic Advisor",
    bio: "Danah is pursuing an MPH in Public Health Nutrition at CUNY School of Public Health & Health Policy, USA. Certified in Plant-Based Nutrition through eCornell and trained in Food Management Studies at CUNY Queens College",
    linkedin: "https://www.linkedin.com/in/danah-davis?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    img: "Danah.webp",
  },
  {
    name: "Daniella Yamamoto",
    role: "Advisory Board Member",
    bio: "Daniella is a fundraising and development professional with over a decade of experience supporting international nonprofits focused on environmental conservation and climate action.",
    linkedin: "https://www.linkedin.com/in/daniela-yamamoto-7b953575/",
    img: "Daniela.webp"
  },
  {
    name: "Prof. Germano Mwabu",
    role: "Director (Strategic Growth and Development)",
    bio: "Chartered accountant with a background in nonprofit finance. Ensures every shilling is tracked, reported, and directed where it matters most.",
    linkedin: "https://linkedin.com/",
    img: "Germano.webp",
  },
  {
    name: "Celina Kagendo",
    role: "Director (Operations)",
    bio: "She is a Lecturer at Tharaka University and is currently pursuing a PhD in Social Work at the Catholic University of Eastern Africa, deepening her expertise in community development and social impact.",
    linkedin: "https://www.linkedin.com/in/cgendo?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    img: "Celina.webp",
  },
  {
    name: "Sai Sreenidhi Mudigonda",
    role: "Campaign Advisor & Mentor",
    bio: "A New Roots Institute Leadership Academy Fellow and UCLA Public Affairs student, Sreenidhi brings experience in policy, public health and storytelling. She leads UCLA’s Young People’s Alliance chapter and has contributed to advocacy, health communications and values-based leadership education.",
    linkedin: "https://www.linkedin.com/in/sreenidhimudigonda/",
    img: "Sreenidhi.webp",
  },
  {
    name: "Aipa Grace",
    role: "Lead Agronomist",
    bio: "An Agriculture Extension Specialist, Aipa brings experience in climate-smart agriculture, rangeland restoration and community livelihoods. As ETI's Lead Agronomist, she supports resilient food systems through locally grounded agricultural practices.",
    linkedin: "https://www.linkedin.com/in/aipa-grace-792661154?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    img: "AipaGrace.jpeg",
  },
  {
    name: "Josphat Ekuam",
    role: "Director of Strategic Impact",
    bio: "As Director of Strategic Impact, he leads the development and implementation of programs focused on agroecology and community empowerment.",
    linkedin: "https://www.linkedin.com/in/josphat-ekuam-9137bb215?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    img: "Josphat.webp",
  },
  {
    name: "Thomas Murithi",
    role: "Director (Monitoring and Evaluation)",
    bio: "As Director of Monitoring and Evaluation, he provides strategic leadership in designing, implementing, and assessing programs that drive evidence-based decision-making and measurable impact across education, governance, health and community development sectors.",
    linkedin: "https://www.linkedin.com/in/thomas-murithi?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    img: "Thomas.webp",
  },
  {
    name: "Christine Mwende",
    role: "Programs Manager",
    bio: "She is pursuing a Bachelor of Arts in Gender, Sociology and Psychology at Kenyatta University, equipping her with a deep understanding of the social dynamics that drive sustainable development and community transformation.",
    linkedin: "https://www.linkedin.com/in/cgendo?utm_source=share_via&utm_content=profile&utm_medium=member_android",
    img: "Christine.webp",
  },
  {
    name: "Satin Newland",
    role: "Communications & Digital Advocacy Lead",
    bio: "Satin majors in English with a minor in Environmental Justies at Jay College of Criminal Justice. As a poet * social media coordinator, she blends storytelling with strategy using digital platforms to amplify environmetal justice initatives & community based movements",
    linkedin: "https://www.linkedin.com/in/satin-newland-4719a5368?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    img: "Satin.webp",
  },
  {
    name: "Michelle Amondi",
    role: "Data Coordinator",
    bio: "Majoring in Economics & Statistics at the University of Nairobi, Michelle brings together technical data expertise with a solid grounding in economic trends, statistical methods and evidence based decision making.",
    linkedin: "https://www.linkedin.com/in/michelle-amondi-42261a261?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    img: "Michelle.webp",
  },
  {
    name: "Grace Makena",
    role: "Communications Lead",
    bio: "Grace Makena is the Digital Systems & Data Officer at ETI, a Bachelor of Science in Information Technology and Computer Science professional from Tharaka University who is passionate about using technology and data systems to support impactful organizations.",
    linkedin: "https://www.linkedin.com/in/grace-makena-12b980316?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
    img: "Grace.webp",
  },

]

const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6zM2 9h4v12H2z M4 6a2 2 0 1 0 0-4 2 2 0 0 0 0 4z" />
  </svg>
)

export default function TeamPage() {
  return (
    <div className="bg-white text-[#191919]">

      {/* ── PAGE HERO ── */}
      <section className="pt-56 pb-20 px-6 md:px-12 bg-[#0f1f10]">
        <div className="mx-auto max-w-7xl">
          <div className="grid md:grid-cols-2 gap-8 items-end">
            <h1 className="font-[family-name:var(--font-heading)] text-5xl md:text-6xl font-bold text-white leading-[1.08]">
              Meet Our Team.
            </h1>
            <p className="text-white/60 text-lg leading-relaxed max-w-lg">
              Passionate, experienced and rooted in community. Our team brings together expertise in agriculture, research, policy and advocacy to drive lasting change.
            </p>
          </div>
        </div>
      </section>

      {/* ── TEAM GRID ── */}
      <section className="py-24 px-6 md:px-12">
        <div className="mx-auto max-w-7xl grid sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-14">
          {team.map((member) => (
            <div key={member.name} className="group flex flex-col">
              {/* Photo */}
              <div className="relative rounded-xl overflow-hidden aspect-[4/5] bg-[#edf5ed] mb-5">
                <Image
                  src={`/images/team/${member.img}`}
                  alt={member.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover object-top group-hover:scale-105 transition-transform duration-500"
                />
                {member.linkedin && (
                  <div className="absolute inset-0 bg-[#4F8A4C]/0 group-hover:bg-[#4F8A4C]/75 transition-all duration-300 flex items-center justify-center">
                    <Link
                      href={member.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center gap-2 bg-white text-[#4F8A4C] font-semibold text-sm px-5 py-2.5 rounded-full shadow"
                    >
                      <LinkedInIcon /> View Profile
                    </Link>
                  </div>
                )}
              </div>

              {/* Info */}
              <p className="text-[#4F8A4C] text-xs font-bold uppercase tracking-widest mb-1">{member.role}</p>
              <h3 className="font-[family-name:var(--font-heading)] font-bold text-[#191919] text-lg leading-snug mb-2">
                {member.name}
              </h3>
              {member.bio && <p className="text-[#696969] text-sm leading-relaxed flex-1">{member.bio}</p>}

              {member.linkedin && (
                <Link
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-[#4F8A4C] hover:text-[#3a6b38] text-sm font-semibold transition-colors w-fit"
                >
                  <LinkedInIcon /> LinkedIn
                </Link>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* ── JOIN US STRIP ── */}
      <section className="py-20 px-6 md:px-12 bg-[#0f1f10]">
        <div className="mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col gap-2">
            <p className="text-[#6db96a] text-xs font-bold uppercase tracking-[0.15em]">Join the Team</p>
            <h2 className="font-[family-name:var(--font-heading)] text-3xl font-bold text-white">
              Want to work with us?
            </h2>
            <p className="text-white/60 text-base max-w-lg">
              We&apos;re always looking for passionate people to join our mission. Reach out and let&apos;s talk.
            </p>
          </div>
          <Button asChild className="bg-[#4F8A4C] hover:bg-[#3a6b38] text-white rounded-full px-8 h-12 font-semibold shrink-0 gap-2">
            <Link href="/contact">
              Get in Touch <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </section>

    </div>
  )
}
