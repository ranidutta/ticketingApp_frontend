
import { useNavigate } from 'react-router-dom';

const Header = ()=> {

    const navigate = useNavigate();
 
    const redirectToFunc = (type:string) =>{
        if(type === "Home"){
            navigate('/');
        }
    }
  

  return(
    <div className="flex justify-between mb-5 shadow-2xl bg-green-100 h-22">
      <div className="flex items-center">
        <li className="flex pl-5 cursor-pointer justify-center al">Ticket App</li>
        
      </div>
      <div className="flex items-center">
        <ul className="flex pr-5">
          <li className='px-5 cursor-pointer' onClick={() => redirectToFunc("Home")}>
            Home
          </li>
          <li className='px-5 cursor-pointer' onClick={() => redirectToFunc("Home")}>
            Book Seats
          </li>
        
          
        </ul>
      </div>
    </div>
  )
}

export default Header;