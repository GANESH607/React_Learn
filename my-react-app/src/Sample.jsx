import {useState} from 'react'

function Sample(){
    const[name,Setname] = useState("")

    return (
        <div>
            <input
            type = "text"
            placeholder = "Enter the name"
            value = {name}
            onChange = {(e) => Setname(e.target.value)}
            />
            <h2>
                hello {name || "guest"}
                
            </h2>
        </div>
    )
}

export default Sample;