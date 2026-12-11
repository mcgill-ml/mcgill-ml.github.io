import Image from 'next/image'
import Link from 'next/link';
import { RiDiscordFill, RiInstagramLine, RiLinkedinFill } from "react-icons/ri";
import { IoIosArrowRoundForward } from "react-icons/io";
import getPostMetadata from "../components/getPostMetadata"
import getPresentations from "../components/getPresentations"
import PresentationInfoPopover from "../components/PresentationInfoPopover";
import { getPresentationDescription } from "../components/presentationDescriptions";

export default function Home() {
  const postMetadata = getPostMetadata();
  const postPreviews = postMetadata.slice(0, 3).map((post) => (
    <div key={post.slug}>
      <Link href={`/blog/${post.slug}`}>
          <p className="text-blue-500 text-lg mb-1">{post.title}</p>
      </Link>
    </div>
  ));

  const presentations = getPresentations();
  const presentationPreviews = presentations.slice(0, 6).map((pres, index) => (
    <div key={index}>
      <PresentationInfoPopover
        title={pres.title}
        description={getPresentationDescription(pres)}
        titleClassName="mb-1 text-lg font-semibold text-[#ff3737] focus-visible:outline-[#ff3737]"
      />
      {pres.presenter && <p className="text-white/80 text-sm">{pres.presenter}</p>}
      {pres.affiliation && <p className="text-white/60 text-xs">{pres.affiliation}</p>}
      <p className="text-white/50 text-xs mt-1">{pres.date}</p>
    </div>
  ));  

  return (
    <main className="flex min-h-screen flex-col overflow-x-hidden">

      <div className="relative flex w-full flex-col overflow-hidden bg-black px-4 pb-1 pt-20 text-center sm:px-6 sm:pb-8 md:pt-20">
          <div className="pointer-events-none absolute inset-x-0 top-0 h-80 bg-[radial-gradient(circle_at_top,rgba(185,28,28,0.14),transparent_62%)]" />

          <nav className="absolute right-4 top-4 z-20 flex flex-row items-center gap-2 sm:right-6 sm:top-5" aria-label="Social links">
            <Link
              href="https://discord.gg/bUQKQZCkDQ"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="Join our Discord"
              title="Discord"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#5865F2] text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <RiDiscordFill className="text-2xl" aria-hidden="true" />
            </Link>
            <Link
              href="https://www.instagram.com/mcgill.ml/"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="Visit Instagram"
              title="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-gradient-to-br from-[#833AB4] via-[#E1306C] to-[#FCAF45] text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <RiInstagramLine className="text-2xl" aria-hidden="true" />
            </Link>
            <Link
              href="https://www.linkedin.com/company/mcgill-ml/"
              rel="noopener noreferrer"
              target="_blank"
              aria-label="Visit LinkedIn"
              title="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/40 bg-[#0A66C2] text-white shadow-lg transition hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <RiLinkedinFill className="text-2xl" aria-hidden="true" />
            </Link>
          </nav>

          <div className="relative z-10 mb-[29px] ml-0 mr-[7px] flex w-[calc(100%-7px)] max-w-7xl items-center justify-center gap-3 text-center sm:mx-auto sm:mb-0 sm:w-full sm:gap-6">
            <Image
              src="/images/mcgill-ml-mark.png"
              alt=""
              aria-hidden="true"
              width={64}
              height={64}
              sizes="(min-width: 768px) 160px, (min-width: 640px) 144px, 138px"
              className="h-28 w-28 shrink-0 rounded-xl object-cover min-[430px]:h-[138px] min-[430px]:w-[138px] sm:h-36 sm:w-36 md:h-40 md:w-40"
            />
            <h1
              className="min-w-0 text-center text-[clamp(1.375rem,6vw,1.875rem)] font-bold leading-tight text-[#ff9f9f] sm:text-4xl md:text-5xl"
              style={{fontFamily: 'Georgia, "Times New Roman", serif'}}
            >
              <span className="block whitespace-nowrap">McGill Machine</span>
              <span className="block whitespace-nowrap">Learning Group</span>
            </h1>
          </div>

          <div className="relative z-10 mx-auto mt-4 w-full px-4 sm:px-6 md:mt-8">
            <Link
              href="/review"
              className="relative mx-auto flex min-h-44 w-fit max-w-full items-center justify-center gap-3 overflow-hidden rounded-3xl bg-[linear-gradient(115deg,#ff3737_0%,#d21f2b_48%,#8b0015_100%)] py-4 pl-6 pr-4 text-left text-[1.375rem] font-semibold leading-tight text-white shadow-xl shadow-red-950/30 transition hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-4px] focus-visible:outline-white sm:min-h-60 sm:gap-6 sm:py-5 sm:pl-7 sm:pr-5 sm:text-[2.125rem]"
              style={{fontFamily: 'Georgia, "Times New Roman", serif'}}
            >
              <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgba(255,255,255,0.12),transparent_46%,rgba(0,0,0,0.06))]" />
              <span className="relative z-10 flex h-32 w-32 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/35 bg-black shadow-inner sm:h-44 sm:w-44 sm:rounded-2xl">
                <Image
                  src="/images/review-crest.png"
                  alt="McGill crest with crossed academic tools"
                  width={1300}
                  height={1060}
                  className="h-full w-full object-cover"
                />
              </span>
              <span className="relative z-10">
                <span className="block">McGill</span>
                <span className="block">Machine</span>
                <span className="block">Learning</span>
                <span className="block">Review</span>
              </span>
            </Link>
            <p
              className="mt-3 text-center text-sm text-[#ffe0e0] sm:text-base"
              style={{fontFamily: 'Georgia, "Times New Roman", serif'}}
            >
              Affiliated student publication launching in Winter 2027.
            </p>
          </div>

      </div>

      <div className='flex flex-col items-center bg-black py-0 text-white sm:py-5'>

        <div className='homepage-serif flex w-3/4 flex-col items-start justify-start lg:w-1/2 xl:w-1/2 2xl:w-1/2'>

        <div className='mt-10 mb-5'>
          <h2 className="mb-4 flex text-3xl font-bold text-[#ff9f9f]" style={{fontFamily: 'Georgia, "Times New Roman", serif'}}>
            About
          </h2> 
          <div className="relative z-10 mb-6 w-full rounded-[2rem] bg-stone-900 p-2.5 shadow-2xl sm:p-3">
            <div className="grid aspect-[1059/433] w-full grid-cols-[minmax(0,1.9fr)_minmax(0,1fr)] grid-rows-2 gap-2 sm:gap-3">
              <figure className="group relative row-span-2 overflow-hidden rounded-2xl border border-white/10 bg-stone-800 shadow-2xl">
                <Image
                  src="/images/home-crowd.jpg"
                  alt="A crowded McGill machine learning group meeting"
                  fill
                  sizes="68vw"
                  className="object-cover object-center transition duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/10" />
                <figcaption className="absolute bottom-2 left-2 max-w-[calc(100%-1rem)] rounded-full border border-white/20 bg-black/45 px-1.5 py-0.5 text-left text-[0.42rem] font-semibold uppercase leading-tight tracking-[0.1em] text-white backdrop-blur-sm sm:bottom-4 sm:left-4 sm:max-w-[calc(100%-2rem)] sm:px-3 sm:py-1 sm:text-xs sm:tracking-[0.16em]">
                  Hiroki Naganuma (UdeM, Mila)
                </figcaption>
              </figure>

              <figure className="group relative overflow-hidden rounded-2xl border border-white/10 bg-stone-800 shadow-xl">
                <Image
                  src="/images/home-buildings.jpg"
                  alt="Montreal buildings viewed from above"
                  fill
                  sizes="32vw"
                  className="object-cover object-[center_61%] transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <figcaption className="absolute bottom-1.5 left-1.5 max-w-[calc(100%-0.75rem)] rounded-lg border border-white/20 bg-black/45 px-1.5 py-0.5 text-left text-[0.42rem] font-semibold uppercase leading-tight tracking-[0.1em] text-white backdrop-blur-sm sm:bottom-3 sm:left-3 sm:max-w-[calc(100%-1.5rem)] sm:rounded-xl sm:px-3 sm:py-1 sm:text-[0.65rem] sm:tracking-[0.16em]">
                  View from the workshop
                </figcaption>
              </figure>

              <figure className="group relative overflow-hidden rounded-2xl border border-white/10 bg-stone-800 shadow-xl">
                <Image
                  src="/images/home-whiteboard.jpg"
                  alt="A machine learning presentation at the whiteboard"
                  fill
                  sizes="32vw"
                  className="object-cover object-center transition duration-700 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                <figcaption className="absolute bottom-1.5 left-1.5 max-w-[calc(100%-0.75rem)] rounded-lg border border-white/20 bg-black/45 px-1.5 py-0.5 text-left text-[0.42rem] font-semibold uppercase leading-tight tracking-[0.1em] text-white backdrop-blur-sm sm:bottom-3 sm:left-3 sm:max-w-[calc(100%-1.5rem)] sm:rounded-xl sm:px-3 sm:py-1 sm:text-[0.65rem] sm:tracking-[0.16em]">
                  Presentation on self-play (RL)
                </figcaption>
              </figure>
            </div>
          </div>
          <p className="text-lg text-white">
            We are the McGill Machine Learning Group, a student-led university organization. Our mandate is investigating cutting-edge advancements in ML research, and experimenting with them in projects.
          </p>
          <p className="mt-6 text-lg text-white">
            We also frequently discuss issues related to AI ethics and AI safety, on which we hold lively roundtable debates.
          </p>
          <p className="mt-6 text-lg text-white">
            We hold weekly student-led sessions discussing ML advancements. A few times a year, we directly invite professors, researchers, and ML startup founders, to hold public seminars for the student community through us.
          </p>
          <p className="mt-6 text-lg text-white">
            We build ML physical projects, such as our automated robot arm, where we implement and fine-tune various policies to achieve generalization.
          </p>
        </div>

        </div>

        <div className='homepage-serif flex w-3/4 flex-col items-start justify-start lg:w-1/2 xl:w-1/2 2xl:w-1/2'>

          <div className='mt-10 mb-5'>

          <div className='flex flex-col md:flex-row md:items-start md:justify-between mb-4'>

          <div>
            <h2 className="mb-1 flex text-3xl font-bold text-[#ff9f9f]">
              Recent Presentations
            </h2>
            <p className="mb-2 text-sm text-white/60 md:mb-0">Click on any title to view info.</p>
          </div>

          <Link href="/presentations">
            <div className="flex items-center text-lg text-white underline">
              <p>View all presentations</p>
              <IoIosArrowRoundForward className="ml-1 text-2xl"/>
            </div>
          </Link>

          </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-lg">
              {presentationPreviews}
            </div>
          </div>

          <div className='mt-10 mb-5'>
            <h2 className="mb-4 flex text-3xl font-bold text-[#ff9f9f]">
              Executive Team
            </h2>
            <div className="grid grid-cols-1 gap-x-10 gap-y-4 text-white sm:grid-cols-2">
              <div><p className="text-lg font-semibold">Dani Kalaaji</p><p className="text-sm text-[#ffe0e0]/75">President</p></div>
              <div><p className="text-lg font-semibold">Le Tuan Huy (Tony) Nguyen</p><p className="text-sm text-[#ffe0e0]/75">Vice-President</p></div>
              <div><p className="text-lg font-semibold">Arthur Feld</p><p className="text-sm text-[#ffe0e0]/75">VP External</p></div>
              <div><p className="text-lg font-semibold">Béatrice Richer</p><p className="text-sm text-[#ffe0e0]/75">VP External</p></div>
              <div><p className="text-lg font-semibold">Denis Kul</p><p className="text-sm text-[#ffe0e0]/75">Social Media Coordinator</p></div>
              <div><p className="text-lg font-semibold">Aymen Boustani</p><p className="text-sm text-[#ffe0e0]/75">Presenter</p></div>
              <div><p className="text-lg font-semibold">Georges Hawi</p><p className="text-sm text-[#ffe0e0]/75">Presenter</p></div>
            </div>
          </div>

          <div className='mt-10 mb-5'>

          <div className='flex flex-col md:flex-row md:items-start md:justify-between mb-4'>

          <h2 className="mb-2 flex text-3xl font-bold text-[#ff9f9f] md:mb-0">
            Latest Posts
          </h2>

          <Link href="/blog">
            <div className="flex items-center text-lg text-white underline">
              <p>View all posts</p>
              <IoIosArrowRoundForward className="ml-1 text-2xl"/>
            </div>
          </Link>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3 gap-4 text-lg">
            {postPreviews}
          </div>

          </div>

          <div className='mt-10 mb-5 pb-14'>
          <h2 className="mb-4 flex text-3xl font-bold text-[#ff9f9f]">
            Contact
          </h2> 
            <p className="text-lg text-white">
              <span className="block">The best way to reach us is via Instagram (@mcgill.ml).</span>
              <span className="mt-2 block">
                Feel free to join the <Link href="https://discord.gg/bUQKQZCkDQ" target="_blank" rel="noopener noreferrer" className="text-[#ff9f9f] underline">Discord</Link> for consistent updates.
              </span>
            </p>
          </div>
          
        </div>
      </div>

    </main>
  )
}
