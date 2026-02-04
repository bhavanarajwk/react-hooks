import { useState } from "react";
function useLocal(){

    const[data,setData]=useState(localStorage.getItem('a'));
    function settData(data){
        localStorage.setItem('a',data);
        setData(data);

    }
    return [data,settData];

}
export default useLocal;