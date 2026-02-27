import React from 'react'

const Navbar = () => {
  return (
    <div>
    <div style={{display:"flex",justifyContent:'space-between',boxShadow:"5px 5px 10px grey",padding:"15px"}}>
        <div style={{display:"flex",flexDirection:"row",gap:"40px",}}>
            <h2 style={{color:"red", marginRight:"10px"}}>KFC</h2>
            <h4 style={{paddingtop:"30px"}}>menu</h4>
            <h4  style={{paddingtop:"30px"}}>Deals</h4>
        </div>
    
    <div style={{display:"flex",flexDirection:"row",gap:"40px"}} >
        <h3>🤖User</h3>
        <h4 style={{paddingtop:"18px"}}>🛒cart</h4>
        <h4 style={{paddingtop:"18px"}}>sign-In</h4>
    </div>
         
         </div>

         <div style={{backgroundColor:"black",color:"white",marginTop:"-20px",display:"flex",justifyContent:"space-between",padding:"10px"}}>
<h3>Let's order for delivary,Pickup,or dine-In</h3>
<button style={{padding:"5px 30px",border:"none",borderRadius:"25px",background:"red",marginRight:"100px"}}>signin</button>
         </div>
         </div>
  )
}

export default Navbar