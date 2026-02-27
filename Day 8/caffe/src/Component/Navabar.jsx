import React from 'react'

const Navabar = () => {
  return (
    <div>
<div style={{display:"flex",justifyContent:"space-between",backgroundColor:"white",boxShadow:"10px 10px 5px lightgrey"}}>
<div style={{display:"flex"}}>
   <h1 style={{color:"red",marginTop:"30px"}}> <i> ☕BARISTA</i></h1>
   
   <img src="https://www.barista.co.in/sites/default/files/HR_Join_Us.png" alt="" style={{height:"99px",width:"160px",marginLeft:"30px"}}/>
    <img src="https://www.barista.co.in/themes/custom/barista/img/logo-diner.svg" alt="" style={{height:"99px",width:"160px",marginLeft:"30px"}}/> 
</div>

<div>
 <input type="text" placeholder=' 🔎search for your cofee' style={{width:"50vw",height:"7vh",borderRadius:"px",border:"2px solid black",margin:"20px",marginRight:"100px",fontSize:"20px"}} />
 <img src="https://toppng.com/public/uploads/preview/menu-icon-png-3-lines-115527443952i5kyd8l3b.png" alt="" style={{height:"50px",borderRadius:"30px",marginRight:"15px",marginTop:"10px"}} />   
</div>




</div>
    </div>
  )
}

export default Navabar

