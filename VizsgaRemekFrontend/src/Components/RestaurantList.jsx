import {jwtDecode} from "jwt-decode";
import { RestaurantCard } from "./RestaurantCard"
import { Navigate, NavLink } from "react-router-dom";


addEventListener("onLoad", function() {
  checkButton();
});

const checkAdmin = async () => {
  const token=localStorage.getItem("token");
  if (!token) return null;

  try{
    const decoded=jwtDecode(token);
    return (
        decoded.role||
        decoded["http://schemas.microsoft.com/ws/2008/06/identity/claims/role"]
    );
  }
  catch(err){
    console.error("Hibás token",err);
    return null;
  }
}
const checkButton = async () => {
    const role = await checkAdmin();
    var x = document.getElementById("CreateRes");
  if (role === "admin") {
    x.style.display = "none";
  } 
  if(role === "user") {
    x.style.display = "block";
  }
}




function RestaurantList({ restaurants }) {
  return (
    <>
      <table>
        <thead>
        <tr>
          <th><button  id="#CreateRes"><NavLink to="/create">Új étterem</NavLink></button></th>
          <th></th>
          <th></th>
        </tr>
        </thead>
        <tbody>
        {Array.from({ length: Math.ceil(restaurants.length / 3) }).map((_, rowIndex) => (
          <tr key={rowIndex}>
            <td><RestaurantCard id={rowIndex * 3} /></td>
            <td><RestaurantCard id={rowIndex * 3 + 1} /></td>
            <td><RestaurantCard id={rowIndex * 3 + 2} /></td>
          </tr>
        ))}
        </tbody>
      </table>
    </>
  )
}

export default RestaurantList