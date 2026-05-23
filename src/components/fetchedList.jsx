import {useEffect, useState } from "react";
import DisplayList from "./displayList";

export default function DragonBallImages(){
    const [data,setData] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    
    useEffect(()=>{
        let ignore = false;
            fetch("https://dragonball-api.com/api/characters?limit=20")
            .then((res)=>res.json())
            .then((result)=>{
                if(!ignore){
                    setData(result.items);
                    setIsLoading(false);
                }
            })
            return () => {
                ignore = true;
            }
    },[]);

    if(isLoading){
        return <h1>Loading characters... Please wait!</h1>
    }
    return(
        <DisplayList list={data} />
    )

}