import React from 'react'

  const Footer = () => {
    return (
      <>
      <div>

        <div style={{backgroundColor:"black" ,color:"#fff",padding:"20px",  display:"flex", flexDirection:"row" ,justifyContent:"center", gap:"70px",marginTop:"230px"}}>

          
          {/* first information */}

          <div>
            <h1>Menu</h1>
            <p>What's new <br />
            Food <br />
            Drinks </p>
          </div>

  {/* second information */}
          <div>
            <h1>Get to know us</h1>
            <p>Contact us <br />
          Store Locator<br />
            Investor's reletions <br />
            Terms & Conditions 
          </p>
          </div>

  {/* third information */}
          <div>

            <h1> Quick Links</h1>
            <p>
            Be our Distributor <br />
          Franchise with us! <br />
          Carrers  <br />
          Be a Barista
            </p>
          </div>

  {/* fourth card information */}

          <div>
            <h1>Connect with us</h1>
            <p>
  Facebook<br />
  Twitter <br />
  Instagram <br />
  Linkdin
            </p>
          </div>


        </div>
      </div>
      </>
    )
  }

  export default Footer