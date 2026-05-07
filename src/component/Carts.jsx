

const Carts = ({carts,setcarts}) => {
    const totalprice =carts.reduce((sum, cart)=> sum+ cart.price, 0)

    const removecartitem =(id) =>{
        const filtercart = carts.filter(cart =>cart.id != id)
        setcarts(filtercart)
    }
    if(carts.length ===0){
        return  <div className="text-center py-20">
        <h2 className="text-2xl font-bold text-gray-400">🛒 Cart is empty</h2>
        <p className="text-gray-400 mt-2">Please add some tools to your cart</p>
      </div>
    }
    const handelpayment =()=>{
        setcarts([])
    }
    return (
        
        <div className="space-y-4 border border-gray-200 p-4 rounded-lg my-7 shadow-lg">
            <h1>Your Carts</h1>
            {
                carts.map(cart=>(
                    <div key={cart.id}>
                        <div className="flex items-center justify-between p-5 shadow-lg rounded-lg bg-gray-100">
                            <div className="flex items-center gap-3">
                               <div className="bg-white p-2 rounded-full">
                                 <img className="w-6  " src={cart.icon} alt="" />
                               </div>
                            <div>
                                <h1>{cart.name}</h1>
                                <p className="text-xl text-gray-400">${cart.price}</p>
                            </div>
                            </div>
                            <div>
                                <button onClick={()=> removecartitem(cart.id)} className="btn text-red-500">Remove</button>
                            </div>
                        </div>
                    </div>
                ))
            }
            <div className="flex justify-between">
                <h1 className="text-3xl font-bold">Total</h1>
                <h1 className="text-3xl font-bold">${totalprice}</h1>
            </div>
            <button onClick={handelpayment} className="w-full btn bg-[linear-gradient(to_right,#4F39F6,#9514FA)] text-white rounded-full">Proceed to Checkout</button>
        </div>
    );
};

export default Carts;