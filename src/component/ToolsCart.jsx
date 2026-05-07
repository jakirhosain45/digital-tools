import { use } from "react";
import toast from "react-hot-toast";
const toolpromise = fetch("./carts.json").then((res) => res.json());

const ToolsCart = ({ carts, setcarts }) => {
  const tools = use(toolpromise);

  const addcarts = (tool) => {
    const macthing = carts.find((c) => c.id === tool.id);
    if (macthing) {
      toast.error("Item alredy add");
      return;
    }
    setcarts([...carts, tool]);
    toast.success("Item added to cart");
  };
  const isIncart = (id) => carts.find((cart) => cart.id == id);
  const tagColor = (tagtype) => {
  if (tagtype === "popular") return "badge-warning";
  if (tagtype === "bestseller") return "badge-success";
  if (tagtype === "newfeature") return "badge-info";
  return "badge-neutral";
};
  return (
    <div className="container mx-auto grid lg:grid-cols-3 md:grid-cols-2 gap-8 px-2">
      {tools.map((tool) => (
        <div key={tool.id} className="card  bg-base-100 shadow-sm hover:cursor-pointer hover-3d hover:bg-purple-50">
          <div className="card-body">
            <div className="flex justify-end">
                <span className={`badge badge-xs ${tagColor(tool.tagtype)}`}>{tool.tag}</span>
            </div>
            <img className="w-10 h-10" src={tool.icon} alt="" />
            <div className="">
              <h2 className="text-3xl font-bold">{tool.name}</h2>
              <p className="text-gray-400">{tool.description}</p>
            </div>
            <ul className="mt-4 space-y-2 text-gray-400">
              {tool.features.map((feature, index) => (
                <li key={index} className="flex items-center gap-2">
                  <span className="text-green-500">✅</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <span className="text-xl">${tool.price}/mo</span>
            <div className="mt-6">
              <button
                disabled={isIncart(tool.id)}
                onClick={() => addcarts(tool)}
                className="btn rounded-full btn-primary btn-block bg-[linear-gradient(to_right,#4F39F6,#9514FA)]"
              >
                Buy Now
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default ToolsCart;
