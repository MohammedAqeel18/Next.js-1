"use client";
import { useEffect,useState } from "react";


export default function CSR(){
 const [users,setUsers]= useState(null)

 useEffect(()=> {

    let mounted = true;

    fetch("https://jsonplaceholder.typicode.com/users")
    .then(res=>res.json())
    .then(data=> {if (mounted) setUsers(data)})
    .catch(err=> {if (mounted)setUsers([])})
    
    return () => {mounted= false; };
 },[])

 if (!users) return <p> Loading ... Please Wait....</p>

    return(
        <div> 
        <h1 className="p-2 mt-2 font-bold text-2xl text-center"> This is Client Side Rendering</h1>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-2">  
            {users.map(users => (
            <div key={users.id} className="p-4 bg-yellow-100 mt-4 ">
                <h1> Name : {users.name}</h1>
                <h1> Email : {users.email}</h1>
                <h1> Address : {users.address.city}</h1>
                 </div>    
            ))}
             </div>
             </div>
        
    )
}