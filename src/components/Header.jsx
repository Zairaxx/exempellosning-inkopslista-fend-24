import { useDispatch, useSelector } from "react-redux"
import { toggleMode, setUsername } from "../redux/GroceryListSlice"
import { useState } from "react";

const Header = () => {

    const [name,setName] = useState("");

    const dispatch = useDispatch();
    const username = useSelector((store) => store.groceryList.username)

    return <>
        <h2>Welcome {username}!</h2>
        <button onClick={() => { dispatch(toggleMode())}}>Toggle mode</button>
        <br/>
        <input type="text" onChange={ (e) => {setName(e.target.value)}} />
        <button onClick={() => {dispatch(setUsername(name))}}>Enter name</button>

    </>
}

export default Header