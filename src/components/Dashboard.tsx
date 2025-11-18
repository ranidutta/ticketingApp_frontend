import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom';
const Dashboard = () =>{

    const [response, setResponse] = useState([]);
    const [seat, setSeats] = useState([]);
    const navigate = useNavigate();

    let EVENT_ID = 0;

    useEffect(() => {

        fetchData()

    }, []);

    const fetchData = async() => {
        const data = await fetch("http://localhost:5000/events/37/seats");
        const responsedata = await data.json();
        EVENT_ID = responsedata.data[0].id;
        setResponse(responsedata.data[0]);
        const seatData = responsedata?.data[0]?.seats.split(',');
        setSeats(seatData);
       
    }

    const handleNextFunc = () => {
        navigate(`/holdSeats/${EVENT_ID}`);
    }

    return (
        <div>
            <h1 className='flex text-center justify-center items-center m-auto text-lg'>Available seats</h1>
            <div className='flex items-center m-auto justify-center'>
                {seat.map((items, index) => {
                    return (
                        <div onClick={()=>{handleNextFunc()}} className='flex items-center m-4 p-2 h-[250px] w-[250px] rounded-2xl cursor-pointer shadow-2xl shadow-blue-100 hover:bg-blue-100' key={index}>
                            <h1 className='flex text-center justify-center items-center m-auto text-lg'>{items}</h1>
                        </div>
                    )
                })}
            </div>
        </div>
    )


}

export default Dashboard;