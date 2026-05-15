import { use, useCallback, useEffect, useState } from 'react'
import CardItem from './components/CardItem'

const App = () => {
  const [info,setInfo] = useState({
    moves: 0,
    found: {},//object with key as id and value as true/false
    pair: [],//array of two elements
    data:[],
    gameEnd: false,
  });

  useEffect(()=>{
handleDataCreation();
  },[])




  const handleMoveCalculation = useCallback(
  (id) =>{
    let moves = info.moves + 1;
    let pair = [...info.pair];
    let found = {...info.found};
  if(info?.pair?.length){
    //we need to add check logic
    if(pair[0]%10===id%10){
      //found the match
     found[id]=true;
     found[pair[0]]=true;

     if(Object.keys(found)?.length===info?.data?.length){
      setInfo((prev)=>({...prev,gameEnd: true}));
    }
  }
      //no pai match
      pair=[];
    }
  else{
    pair.push(id);
  }
    setInfo((prev)=>({...prev, moves, pair, found}));
  
},[info?.moves,info?.pair,info?.found]
);
  const handleDataCreation=useCallback(()=>{
          let data = [];
  for(let i=0;i<20;i++){
    data?.push({id:i});
  }

  //shuffle it 

  for(let i=19;i>=0;i--){
 const j=Math.floor(Math.random()*(i+1));
 let temp=data[i];
 data[i]=data[j];
 data[j]=temp;
  }
  setInfo((prev)=>({...prev,data}));
  },[])

  //shuffle it
  const handleRestart=useCallback(()=>{ 
    setInfo((prev)=>({
      ...prev,
      moves: 0,
      found: {},//object with key as id and value as true/false
      pair: [],//array of two elements
     
      gameEnd: false,
    }));
    handleDataCreation();
  },[])

  return (
    <div className="flex flex-col items-center min-h-screen bg-gradient-to-br from-indigo-100 via-purple-50 to-pink-100 p-4">
      {/* Heading Section */}
      <div className="text-center mb-6 flex flex-col">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4 bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">React Memory Game</h1>
        <div className="flex gap-4 justify-center text-lg font-semibold text-gray-700">
          <div className="bg-white px-4 py-2 rounded-full shadow-md">
            Moves : <span className="text-blue-600">{info?.moves}</span>
            </div>
          <div className="bg-white px-4 py-2 rounded-full shadow-md">
            Found : <span className="text-green-600">{Object.keys(info?.found)?.length}</span> /20
          </div>
        </div>
      </div>
      {/* game Section */}
      <div className="bg-white rounded-lg shadow-2xl p-6 mb-6 border border-gray-700">
        <div className="flex flex-wrap justify-center max-w-2xl">
          {info?.data?.map((ele,index)=>(
            <CardItem
             key={index} 
             index={index} 
             cardData={ele}
             handleMoveCalculation={handleMoveCalculation}
             isGlobalFlipped={info?.found[ele.id] || false}
             />
          ))}
        </div>

      </div>
          <div
          onClick={handleRestart}
           className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-8 py-3 rounded-full font-semibold hover:from-red-600 hover:to-pink-700 transform hover:scale-105 transition-all duration-200 shadow-lg cursor-pointer">Restart Game</div>
       {/* //endup the game */}
{ info?.gameEnd &&   <div className="fixed inset-0 bg-opacity-50 flex items-center justify-center z-50">
    <div className="bg-white rounded-2xl p-8 shadow-2xl text-center max-w-md mx-4">
      <div className="text-6xl mb-4">🎉</div>
      <h2 className="text-3xl font-bold text-gray-800">Congratulations</h2>
      <p className="text-gray-600">You've found all the pairs!</p>
      <p className="text-2xl font-bold text-blue-600">{info?.moves} moves</p>
      <button
      onClick = {handleRestart}
       className="mt-6 bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-full font-semibold hover:from-blue-600 hover:to-purple-700 transform hover:scale-105 transition-all duration-200 shadow-lg cursor-pointer">
        Play Again
      </button>
      </div>
    </div>}
    </div>
  )
}

export default App
