import rigoImageUrl from "../assets/img/rigo-baby.jpg";
import useGlobalReducer from "../hooks/useGlobalReducer.jsx";
import Prueba1 from "./Prueba1"
import ParametrosPadreHijos from "./ParametrosPadreHijos"
import React,{useState,useEffect} from 'react'
import {obtenerAgendas} from "./../services/fetchs"

export const Home = () => {

  const {store, dispatch} =useGlobalReducer()

  const [contador, setContador] = useState(0)

  useEffect(() => { 
	obtenerAgendas()
	
  }, []);


  const nombreUser = "Vlad"

	return (
		<div className="text-center mt-5">
			<h1>Hello Rigo!!</h1>
			<p>
				<img src={rigoImageUrl} />
			</p>
			<p>{contador}</p>
			<button className="btn btn-primary" onClick={()=>setContador(contador +1 )}>+1</button>

			<Prueba1/>
			<ParametrosPadreHijos nombre= {nombreUser}/>
		</div>
	);
}; 