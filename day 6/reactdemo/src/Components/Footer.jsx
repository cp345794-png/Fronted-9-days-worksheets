import React from "react";

const Footer = () => {
  return (
    <div>
      <div
        style={{
          backgroundColor: "black",
          color: "white",
          padding: "30px",
          justifyContent: "center",
          margintop: "20px",
          display: "flex",
          flexDirection: "row",
          gap: "70",
        }}
      >
        <div>
          <img
            src="https://images.ctfassets.net/wtodlh47qxpt/25FSYFuEtGct8NSrtpKe6d/b602f6fe0bf294e6a6dff5d7648bf594/KFC_Logo.svg?h=120&w=120&fm=webp&fit=fill"
            alt="logo img"
            style={{ height: "100px", margintop: "20px" }}
          />
        </div>
        <div>
          <h1>Legal</h1>
          <p>
            Term and condition <br />
            Privacy center <br />
            Disclaimer
            <br />
            Caution Notice
          </p>
        </div>
        <div>
          <h1>KFC India</h1>
          <p>
            About KFC
            <br />
            KFC Care
            <br />
            Careers
            <br />
            Our Golden fast
            <br />
            Responsible Disclouser{" "}
          </p>
        </div>
        <div>
          <h1>kfc food</h1>
          <p>
            menu <br />
            order Lookup <br />
            gift card <br />
            nutrition and allergen
          </p>
        </div>

        <div>
          <h1>support</h1>
          <p>
            get help <br />
            contact us <br />
            KFC Feedback <br />
            privacy center
          </p>
        </div>
      </div>
    </div>
  );
};

export default Footer;
