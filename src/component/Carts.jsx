

const Carts = ({carts,setcarts}) => {
    const totalprice =carts.reduce((sum, cart)=> sum+ cart.price, 0)

    const removecartitem =(id) =>{
        const filtercart = carts.filter(cart =>cart.id != id)
        setcarts(filtercart)
    }
    if(carts.length ===0){
        return  <div>jakir</div>
    }
    return (
        <div>
            {
                carts.map(cart=>(
                    <div key={cart.id}>
                        <div className="">
                            <div>
                            <h1>{cart.name}</h1>
                            </div>
                            <div>
                                <button onClick={()=> removecartitem(cart.id)} className="btn text-red-500">Remove</button>
                            </div>
                        </div>
                    </div>
                ))
            }
            <div>
                <h1>${totalprice}</h1>
            </div>
            <button className="w-full rounded-full">Proceed to Checkout</button>
        </div>
    );
};

export default Carts;