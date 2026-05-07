import user from "/user.png";
import packageimg from "/package.png";
import rocket from "/rocket.png";
const Getsteps = () => {
  return (
    <div className="bg-[#F9FAFC]">
      <div className="container mx-auto py-20">
        <h1 className="text-3xl font-bold text-center">
          Get Started in 3 Steps
        </h1>
        <p className="text-gray-400 text-center">
          Start using premium digital tools in minutes, not hours.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 px-2 py-10 gap-7">
            <div className="card bg-base-100  shadow-sm hover-3d hover:cursor-pointer hover-3d hover:bg-purple-50">
            <div className="flex justify-end p-5">
              <span className="w-8 h-8 rounded-full bg-[linear-gradient(to_right,#4F39F6,#9514FA)] text-white text-sm flex items-center justify-center">
                01
              </span>
            </div>

            <div className="py-4">
              <figure className="px-10 ">
                <img
                  src={user}
                  alt="Shoes"
                  className="rounded-full bg-purple-100 p-2 r"
                />
              </figure>
              <div className="card-body items-center text-center">
                <h2 className="card-title text-2xl">Create Account</h2>
                <p className="text-gray-400">
                  Sign up for free in seconds. No credit card required to get
                  started.
                </p>
              </div>
            </div>
          </div>
          <div className="card bg-base-100  shadow-sm hover:cursor-pointer hover-3d hover:bg-purple-50">
            <div className="flex justify-end p-5">
              <span className="w-8 h-8 rounded-full bg-[linear-gradient(to_right,#4F39F6,#9514FA)] text-white text-sm flex items-center justify-center">
                02
              </span>
            </div>

            <div className="py-4">
              <figure className="px-10 ">
                <img
                  src={packageimg}
                  alt="Shoes"
                  className="rounded-full bg-purple-100 p-2 r"
                />
              </figure>
              <div className="card-body items-center text-center">
                <h2 className="card-title text-2xl">Choose Products</h2>
                <p className="text-gray-400">
                 Browse our catalog and select the tools that fit your needs.
                </p>
              </div>
            </div>
          </div>
          <div className="card bg-base-100  shadow-sm hover:cursor-pointer hover-3d hover:bg-purple-50">
            <div className="flex justify-end p-5">
              <span className="w-8 h-8 rounded-full bg-[linear-gradient(to_right,#4F39F6,#9514FA)] text-white text-sm flex items-center justify-center">
                03
              </span>
            </div>

            <div className="py-4">
              <figure className="px-10 ">
                <img
                  src={rocket}
                  alt="Shoes"
                  className="rounded-full bg-purple-100 p-2 r"
                />
              </figure>
              <div className="card-body items-center text-center">
                <h2 className="card-title text-2xl">Start Creating</h2>
                <p className="text-gray-400">
                  Download and start using your premium tools immediately.
                </p>
              </div>
            </div>
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default Getsteps;
