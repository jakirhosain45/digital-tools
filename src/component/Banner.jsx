import bannerimg from "/banner.png";
const Banner = () => {
  return (
    <div className="grid lg:grid-cols-2 container mx-auto items-center mt-12 gap-12 px-2">
      {/* left */}
      <div className="space-y-6">
        <div className="bg-purple-100 text-[#4F39F6] w-1/2 rounded-lg flex items-center gap-3 p-2">
          <p className="w-4 h-4 rounded-full bg-[linear-gradient(to_right,#4F39F6,#9514FA)]"></p>
          <p>New: AI-Powered Tools Available</p>
        </div>
        <h1 className="text-5xl font-bold">
          Supercharge Your Digital Workflow
        </h1>
        <p className="text-gray-400">
          Access premium AI tools, design assets, templates, and productivity
          software—all in one place. Start creating faster today. Explore
          Products
        </p>
        <div className="flex gap-4">
          <button className="btn bg-[linear-gradient(to_right,#4F39F6,#9514FA)] text-white rounded-full">Explore Products</button>
          <button className="btn rounded-full">Watch Demo</button>
        </div>
      </div>
      {/* right  */}
      <div>
        <img
          className="max-h-[600px] rounded-lg w-full"
          src={bannerimg}
          alt=""
        />
      </div>
    </div>
  );
};
export default Banner;
