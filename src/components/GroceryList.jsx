import { useSelector } from "react-redux"

const GroceryList = () => {

    const groceryList = useSelector(store => store.groceryList.groceryList);
    const username = useSelector(store => store.groceryList.username);
    
    return <>
    <h2>{username}'s grocery list</h2>
    <ul>
        {groceryList.map(grocery => <li>{grocery}</li>)}
    </ul>
    </>
}

export default GroceryList