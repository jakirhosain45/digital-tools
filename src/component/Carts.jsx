

const Carts = ({carts}) => {

    if(carts.length ===0){
        return  <div>jakir</div>
    }
    return (
        <div>
            {
                carts.map(cart=>(
                    <div key={cart.id}>
                        <h1>{cart.price}</h1>
                    </div>
                ))
            }
        </div>
    );
};

export default Carts;