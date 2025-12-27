import React from 'react';

const Navbar = () => {
    return (

        <div className="navbar text-[#130B2D] bg-white">

            <div className='flex justify-between container mx-auto'>

                <div className=" ">
                    <h1 className=" text-2xl font-bold">CS - Ticket System</h1>
                </div>

                <div className="hidden sm:block">
                    <ul className=" flex justify-between items-center gap-[2rem] font-semibold">
                        <li>Home</li>
                        <li>FAQ</li>
                        <li>Changelog</li>
                        <li>Blog</li>
                        <li>Download</li>
                        <li>Contact</li>
                        <li className='btn border-none bg-gradient-to-br from-[#632EE3] to-[#9F62F2] flex-1'>+ New Ticket</li>

                    </ul>
                </div>


                <div className="dropdown dropdown-end sm:hidden">
                    <label tabIndex={0} className="btn border-none bg-gradient-to-br from-[#632EE3] to-[#9F62F2]">
                        Menu
                    </label>
                    <ul tabIndex={0} className="dropdown-content menu p-2 shadow bg-white rounded-box w-52 mt-1 font-semibold">

                        <li>Home</li>
                        <li>FAQ</li>
                        <li>Changelog</li>
                        <li>Blog</li>
                        <li>Download</li>
                        <li>Contact</li>
                        <li className='btn border-none bg-gradient-to-r from-[#632EE3] to-[#9F62F2]'>+ New Ticket</li>
                    </ul>
                </div>



            </div>


        </div>
    );
};

export default Navbar;