import { useState, useEffect } from 'react'
const HoldSeat = () =>{

    const [response, setResponse] = useState([]);
    const [seat, setSeats] = useState([]);

    useEffect(() => {

        fetchData()

    }, []);

    const fetchData = async() => {
        // const data = await fetch("http://localhost:5000/events/37/seats");
        // const responsedata = await data.json();
        // setResponse(responsedata.data);
        // const seatData = responsedata?.data[0]?.seats.split(',');
        // setSeats(seatData);
       
    }

    return (
        <div>
            <h1 className='flex text-center justify-center items-center m-auto text-lg'>Available seats</h1>
            <div className='flex items-center m-auto justify-center'>
                {seat.map((items, index) => {
                    return (
                        <div className='flex items-center m-4 p-2 h-[250px] w-[250px] rounded-2xl cursor-pointer shadow-2xl shadow-blue-100 hover:bg-blue-100' key={index}>
                            <h1 className='flex text-center justify-center items-center m-auto text-lg'>{items}</h1>
                        </div>
                    )
                })}
            </div>
        </div>
    )


}

export default HoldSeat;