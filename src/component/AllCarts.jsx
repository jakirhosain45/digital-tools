import { useState } from "react";
import Carts from "./Carts";
import ToolsCart from "./ToolsCart";

const AllCarts = ({carts,setcarts}) => {
    const [activetab,setactivetab] =useState("tools")
  return (
    <div className="container mx-auto">
      {/* static */}
      <div className="text-center px-2 space-y-3">
        <h1 className="text-4xl font-bold">Premium Digital Tools</h1>
        <p className="text-gray-400">
          Choose from our curated collection of premium digital products
          designed <br /> to boost your productivity and creativity.
        </p>
        {/* name of each tab group should be unique */}
        <div className="tabs tabs-box bg-none my-10">
          <input
            type="radio"
            name="my_tabs_1"
            className="tab rounded-full"
            aria-label="Products"
            onClick={()=> setactivetab('tools')}
            defaultChecked
          />
          <input
            type="radio"
            name="my_tabs_1"
            className="tab rounded-full"
            aria-label={`cart ${(carts.length)}`}
            onClick={()=> setactivetab('carts')}
             
          />
          
        </div>
      </div>
      {/* dynamic */}
      
      
      {
        activetab ==='tools'?(<ToolsCart carts={carts} setcarts={setcarts}/>) :(<Carts carts={carts} setcarts={setcarts}/>)
      }
      <div></div>
    </div>
  );
};

export default AllCarts;
