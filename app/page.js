import { Poppins } from "next/font/google";
import Link from "next/link";
import Image from "next/image";
const poppins = Poppins({
  subsets: ["latin"],
  weight: ["100", "200", "400", "700"],
  display: "swap",
  });

export default function Home() {
  return (
    <main>
      <section className="grid grid-cols-2 min-h-[70vh]">
        <div className="flex flex-col items-center justify-center">
        <p className={`text-2xl font-bold ${poppins.className}`}>The worlds best and the fastest URL Shortner</p>
        <p className="px-20 text-center">No Registration required, easily shortens your links</p>
        <div className='flex justify-center items-center gap-4 my-4'>
            <Link href="/github"><button className='bg-rose-500 shadow-lg px-4 rounded-xl text-white py-2'>Try Now</button></Link>
            <Link href="/github"><button className='bg-rose-500 shadow-lg px-4 rounded-xl text-white py-2'>GitHub</button></Link>
         </div>
        </div>
        <div className="flex relative items-center justify-center">
    <Image className="mix-blend-darken" src={"/vector.jpg"} fill={true} alt="vector image" />
        </div>
          
      </section>
    </main>
  );
}
