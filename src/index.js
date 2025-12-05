import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import HomeScreen from './animation';
import Page2 from './page2';
import Page3 from './page3';
import Page4 from './page4';
import Page5 from './page5';
import Page6 from './page6';
import Page7 from './page7';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import BuyNow from './button_pages/buynow';
import Website1 from './website_pages/web1/website1';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>

      <Routes>
        <Route path="/" element={
          <>
            <HomeScreen />
            <Page2 />
            <Page3 />
            <Page4 />
            <Page5 />
            <Page6 />
            <Page7 />
          </>
        } />

        <Route path="/buynow" element={<BuyNow />} />
        <Route path="/website1" element={<Website1 />} />
      </Routes>
    </BrowserRouter>
    {/* <Website1/> */}
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
