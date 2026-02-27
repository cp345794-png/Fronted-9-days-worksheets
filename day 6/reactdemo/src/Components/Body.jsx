import React from 'react'

const Body = ({img,resname,price}) => {
  console.log(img);
  return (
    <div>
    <div>
      <div style={{height:"70vh,",width:"18vw",backgroundColor:"white",borderRadius:"2opx",padding:"10px",textAlign:"center",boxShadow:"10px 10px 10px"}}>
        <img src={img} alt="" style={{height:"30vh",width:"15vw"}} />
        <h1>{resname}</h1>
       <p> Min order value is a ₹{price}</p>
       <p style={{textDecoration:"underline"}}>view details</p>
       <button style={{backgroundColor:"black",borderRadius:"20px",color:"white",border:"none",padding:"5px 15px"}}
       >apply offer</button>

      </div>
      
      </div> 
 




    </div>

  )
}

export default Body


//      <div>   
// <div style={{height:"70vh,",width:"18vw",backgroundColor:"white",borderRadius:"2opx",padding:"10px",textAlign:"center",boxShadow:"10px 10px 10px"}}>
// <img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/sm/ADDCHK99.jpg?ver=77.75" alt=""  style={{height:"30vh",width:"15vw"}} />
// <h1>2PC HOT &CRIPSY CHICKEN @ RS₹99</h1>
// <p>min order value 499</p>
//  <p style={{textDecoration:"underline"}}>view details</p>
//        <button style={{backgroundColor:"black",borderRadius:"20px",color:"white",border:"none",padding:"5px 15px"}}>Apply offer</button>

// </div>

// </div>




// second card 



{/* <div style={{height:"70vh,",width:"18vw",backgroundColor:"white",borderRadius:"2opx",padding:"10px",textAlign:"center",boxShadow:"10px 10px 10px"}}>
<img src="https://orderserv-kfc-assets.yum.com/15895bb59f7b4bb588ee933f8cd5344a/images/offers/sm/BIGSAVE.jpg?ver=77.75" alt=""  style={{height:"30vh",width:"15vw"}} />
<h1>  Up to 100 off</h1>
<p>min order value 699</p>
 <p style={{textDecoration:"underline"}}>view details</p>
       <button style={{backgroundColor:"black",borderRadius:"20px",color:"white",border:"none",padding:"5px 15px"}}>Apply offer</button>
</div>
</div> */}