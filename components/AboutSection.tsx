import Image from "next/image";
export default function AboutSection(){
    return (
  <section className="px-55 bg-[#2d1b4e] py-10 my-10">
  <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 md:items-center md:gap-8">
      <div>
        <div className="max-w-prose md:max-w-none">
          <h2 className="text-2xl font-semibold text-gray-900 sm:text-3xl text-white">
            Nous sommes basés à Touba Ndorong
          </h2>

          <p className="mt-4 text-pretty text-gray-700 text-white">
            Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ducimus similique eos minima quas mollitia blanditiis!
          </p>
        </div>
      </div>

      {/* <div>
        <Image src="/images/bg.jpg" className="rounded" alt="">
      </div> */}
    </div>
  </div>
</section>
    )
};

