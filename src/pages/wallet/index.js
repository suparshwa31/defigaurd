import React, { useState } from 'react';

import '../../App.css';

import Header from '../../components/header';
import Footer from '../../components/footer';
import WalletComponent from '../../components/wallet';

const Wallet = () => {
  return (
    <div>
      <div className="header_section">
        <Header />
      </div>
      <div className="team_section layout_padding">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="team_main">
                <hr className="border" />
                <h1 className="services_taital">Wallet</h1>
                <hr className="border" />
              </div>
            </div>
          </div>
          <div className="team_section_2">
            <div className="row">
              <div className="col-md-12">
                <WalletComponent />
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Wallet;
