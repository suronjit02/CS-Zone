import React from 'react';
import Image1 from '../assets/vector1.png'

const Banner = ({ inProgressCount, resolvedCount }) => {

    return (


        <div className='sm:container sm:mx-auto mx-5 flex  justify-between sm:gap-5 gap-3 my-15 sm:h-[250px]'>

            {/* first card */}
            <div className="card card-xs shadow-sm bg-gradient-to-br from-[#632EE3] to-[#9F62F2] flex-1 ">

                <div className="flex justify-between  ">

                    <div>
                        <img className='sm:h-[300px] h-full' src={Image1} alt="" />
                    </div>

                    <div className='flex justify-center items-center flex-col'>

                        <span className='card-title sm:hidden'>In</span>

                        <h2 className="card-title sm:text-2xl"><span className='card-title hidden sm:block sm:text-2xl'>In</span>Progress</h2>

                        <h2 className="card-title sm:text-6xl text-2xl">{inProgressCount}</h2>

                    </div>

                    <div>
                        <img className="scale-x-[-1] sm:h-[300px] h-full" src={Image1} alt="" />
                    </div>

                </div>

            </div>


            {/* second card */}
            <div className="card card-xs shadow-sm bg-gradient-to-r from-[#54CF68] to-[#00827A] flex-1">

                <div className="flex justify-between ">

                    <div>
                        <img className='sm:h-[300px] h-full' src={Image1} alt="" />
                    </div>

                    <div className='flex justify-center items-center flex-col'>

                        <h2 className="card-title sm:text-2xl">Resolved</h2>

                        <h2 className="card-title sm:text-6xl text-2xl">{resolvedCount}</h2>
                    </div>

                    <div>
                        <img className="scale-x-[-1] sm:h-[300px] h-full" src={Image1} alt="" />
                    </div>

                </div>
            </div>

        </div>



    );
};

export default Banner;