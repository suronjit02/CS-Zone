import React from 'react';

import { FaFacebook, FaTwitter, FaLinkedin } from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";

const Footer = () => {
    return (
        <div className="bg-black text-white py-10">

            <div className="sm:container sm:mx-auto px-10 grid grid-cols-1 sm:grid-cols-5 gap-6 sm:gap-10 sm:justify-items-center text-center sm:text-left">

                <div>
                    <h3 className="text-xl font-bold mb-3">CS - Ticket System</h3>
                    <p className="text-sm">
                        Lorem ipsum dolor sit amet, consectetur adipisicing elit. Animi, non esse voluptatem quae possimus voluptatibus dolorem id accusantium tempore ratione quidem maiores.
                    </p>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-3">Company</h3>
                    <ul className="space-y-2">
                        <li>About Us</li>
                        <li>Our Mission</li>
                        <li>Contact Sales</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-3">Service</h3>
                    <ul className="space-y-2">
                        <li>Products & Services</li>
                        <li>Customer Stories</li>
                        <li>Download Apps</li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-bold mb-3">Information</h3>
                    <ul className="space-y-2">
                        <li>Privacy Policy</li>
                        <li>Terms & Conditions</li>
                        <li>Join Us</li>
                    </ul>
                </div>

                <div className=''>

                    <h3 className="text-xl font-bold mb-3">Social Links</h3>

                    <ul className='space-y-2 flex flex-col justify-center items-center'>

                        <li className="flex items-center gap-2"> <FaTwitter /> @CS — Ticket System</li>

                        <li className="flex items-center gap-2"> <FaLinkedin /> @CS — Ticket System</li>
                        
                        <li className="flex items-center gap-2"><FaFacebook /> @CS — Ticket System</li>            

                        <li className="flex items-center gap-2">  <HiOutlineMail /> support@cst.com</li>      

                    </ul>
                </div>

            </div>

            <div className='container mx-auto'>
                <hr className="border-gray-700 my-6" />
                <p className="text-center text-sm">
                    © 2025 CS — Ticket System. All rights reserved.
                </p>
            </div>
        </div>

    );
};

export default Footer;