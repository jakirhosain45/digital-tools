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
        <div className="tabs tabs-box justify-center my-10 bg-transparent">
          <input
            type="radio"
            name="my_tabs_1"
            className="tab rounded-full w-40 text-black  font-bold"
            aria-label="Products"
            onClick={()=> setactivetab('tools')}
            style={activetab === 'tools' ? {background: "linear-gradient(to right, #4F39F6, #9514FA)", color: "white"} : {}}
            defaultChecked
          />
          <input
            type="radio"
            name="my_tabs_1"
            className="tab rounded-full w-40 text-black font-bold"
            aria-label={`Cart (${carts.length})`}
            onClick={()=> setactivetab('carts')}
            style={activetab === 'carts' ? {background: "linear-gradient(to right, #4F39F6, #9514FA)", color: "white"} : {}}
             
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
