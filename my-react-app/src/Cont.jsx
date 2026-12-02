import {useState} from 'react'

function Cont(){
    const[name,Setname] = useState("")

    return (
        <div>
            <input>
            type = "text"
            placeholder = "Enter the name"
            value = {name}
            onChange = {(e) => Setname(e.target.value)}
            </input>
            <h2>
                hello {name || "guest"}
            </h2>
        </div>
    )

}
export default Cont;