import React, { use, useState } from 'react';
import { toast } from 'react-toastify';

const Main = ({ ticketsPromise, setInProgressCount, inProgressCount, setResolvedCount, resolvedCount }) => {

    const tickets = use(ticketsPromise);
    const [taskStatusList, setTaskStatusList] = useState([]);
    const [resolvedTasks, setResolvedTasks] = useState([]);

    // ticket card click handle
    const handleCardClick = (ticket) => {

        const alreadyAdded = taskStatusList.find(item => item.id === ticket.id);

        if (alreadyAdded) {

            toast.warning("Already in Task Status!");

            return;
        }

        setTaskStatusList([ticket, ...taskStatusList]);

        setInProgressCount(inProgressCount + 1);

        toast.success('In Progress!');


    };



    // complete button click
    const handleCompleteButton = (ticketId) => {

        setInProgressCount(inProgressCount - 1);
        setResolvedCount(resolvedCount + 1);

        const removedTicket = taskStatusList.find(item => item.id === ticketId);

        setResolvedTasks([removedTicket, ...resolvedTasks]);

        setTaskStatusList(taskStatusList.filter(item => item.id !== ticketId));

        toast.success('Completed!');


    };



    return (
        <div className='sm:container sm:mx-auto mx-5 flex flex-col-reverse sm:flex-row justify-between mb-20 sm:gap-3'>

            <div className='flex-3'>

                <h3 className='text-[#130B2D] text-xl font-semibold mb-3 mt-8 sm:mt-auto'>Customer Tickets</h3>

                <div className='grid sm:grid-cols-2 gap-2'>

                    {tickets
                        .filter(ticket => !resolvedTasks.some(r => r.id === ticket.id))
                        .map((ticket) => (
                            <div
                                onClick={() => handleCardClick(ticket)}
                                className="card bg-white shadow-sm text-[#001931] p-5"
                                key={ticket.id}
                            >
                                <div>
                                    <div className='flex justify-between mx-auto'>
                                        <h2 className="card-title">{ticket.title}</h2>
                                        <p className={`px-4 py-1 rounded-full text-sm font-semibold ${ticket.status === "Open" ? "bg-green-200 text-green-700" : ticket.status === "In Progress" ? "bg-orange-100 text-orange-700" : "bg-gray-100 text-gray-700"}`}>
                                            {ticket.status}
                                        </p>
                                    </div>
                                    <p className='my-3'>{ticket.description}</p>

                                    <div className='flex justify-between font-semibold'>

                                        <div className='flex justify-between gap-3 font-semibold'>
                                            <p>#{ticket.id}</p>
                                            <p className={`px-2 py-1 rounded text-sm font-semibold ${ticket.priority === "High" ? "text-red-700" : ticket.priority === "Medium" ? "text-yellow-700" : ticket.priority === "Low" ? "text-green-700" : ticket.priority === "Critical" ? "text-purple-700" : "text-gray-700"}`}> {ticket.priority} </p>
                                        </div>

                                        <div className='flex justify-between gap-3'>

                                            <p>{ticket.customer}</p>
                                            <p>🗓️ {ticket.createdAt}</p>

                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}


                </div>

            </div>

            <div className='flex-1'>


                {/* task status section */}
                <div className='bg-white p-2 mb-4 rounded-md'>

                    <h3 className='text-[#130B2D] text-xl font-semibold mb-3'>Task Status</h3>

                    {taskStatusList.map((ticket) => (

                        <div key={ticket.id} className="card bg-slate-100  mb-1">

                            <div className="card-body">

                                <h2 className="card-title text-[#130B2D] font-semibold">{ticket.title}</h2>

                                <button
                                    className="btn bg-green-500 border-none"
                                    onClick={() => handleCompleteButton(ticket.id)}
                                >
                                    Complete
                                </button>
                            </div>
                        </div>
                    ))}

                </div>



                {/* resolved section */}
                <div className='bg-white rounded-md p-2 '>

                    <h3 className='text-[#130B2D] text-xl font-semibold mt-4 mb-2'>Resolved Task</h3>

                    {resolvedTasks.map((ticket) => (

                        <div key={ticket.id} className="card bg-slate-100 mb-1">

                            <div className="card-body">

                                <h2 className="card-title text-green-500 font-bold">✅ {ticket.title}</h2>

                            </div>
                        </div>
                    ))}

                </div>






            </div>


        </div>


    );
};

export default Main;