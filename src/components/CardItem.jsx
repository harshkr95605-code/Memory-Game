import React, { useCallback,useState } from 'react'
import Icon1 from "../assets/1.png"
import Icon2 from "../assets/2.png"
import Icon3 from "../assets/3.png"
import Icon4 from "../assets/4.png"
import Icon5 from "../assets/5.png"
import Icon6 from "../assets/6.png"
import Icon7 from "../assets/7.png"
import Icon8 from "../assets/8.png"
import Icon9 from "../assets/9.png"
import Icon10 from "../assets/10.png"
const CardItem=({cardData,handleMoveCalculation,isGlobalFlipped})=> {
  const [isFlipped, setIsFlipped] = useState(false);

  const handleClick=useCallback(()=>{
    setIsFlipped((prev)=>!prev);
    handleMoveCalculation(cardData.id);
setTimeout(() => {
  setIsFlipped(false);
}, 500);  
  },[isFlipped,cardData,handleMoveCalculation])
  const renderImage = useCallback((id)=>{
    switch(id % 10){
      case 0:        return Icon1
      case 1:        return Icon2
      case 2:        return Icon3
      case 3:        return Icon4
      case 4:        return Icon5
      case 5:        return Icon6
      case 6:        return Icon7
      case 7:        return Icon8
      case 8:        return Icon9
      case 9:        return Icon10
      default:
        return Icon1;
    }
  },[])
  return (
    <div 
    onClick={handleClick}
    className="transition-all duration-500 relative rounded-xl card-item float-left m-2 cursor-pointer w-30 h-20 m:h-32 md:h-32 hover:scale-105 shadow-lg "
    style={{
  opacity:isFlipped || isGlobalFlipped ? 0 : 1
}}
    >
     <div
      style={{display:isFlipped?"none":"flex"}}
      className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
        <div className="text-white text-xl md:text-2xl font-bold">?</div>
     </div>
         {/* Image div */}
    <div className=""
    
    >
     <img
     src={renderImage(cardData.id)}
     alt="card"
     className="w-full h-full object-cover rounded-xl"
     />
    </div>
    </div>
  )
}

export default CardItem
