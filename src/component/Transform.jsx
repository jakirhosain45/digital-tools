

const Transform = () => {
    return (
        <div className="bg-[linear-gradient(to_right,#4F39F6,#9514FA)]">
            <div className="space-y-4 py-20">
                <h1 className="text-center text-white text-3xl font-bold">Ready to Transform Your Workflow?</h1>
                <p className=" text-center text-gray-300">Join thousands of professionals who are already using Digitools to work smarter. <br />Start your free trial today.</p>
                <div className="text-center space-x-2">
                    <button className="btn bg-white rounded-full border-0">
                <span
                  style={{
                    background: "linear-gradient(to right, #4F39F6, #9514FA)",
                    WebkitBackgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                  }}
                >
                  Get Started Free
                </span>
              </button>
                    <button className="btn btn-outline btn-primary text-white rounded-full border-white">View Pricing</button>
                </div>
                <p className="text-center text-gray-300">14-day free trial • No credit card required • Cancel anytime</p>
            </div>
            
        </div>
    );
};

export default Transform;