import { jwtDecode } from "jwt-decode";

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
    var x = document.getElementById("editres");
  if (role === "admin") {
    x.style.display = "none";
  } 
  if(role === "user") {
    x.style.display = "block";
  }
}

export const RestaurantCard = async (id) => {
    const response = await fetch("http://localhost:3000/api/restaurants");
    const restaurant = await response.json();

  return (
    <div 
      class="restaurant-card" 
    >
      <div class="restaurant-info">
        <h2>
          {restaurant[id].name}
        </h2>
        <p class="restaurant-address">
          Cím: {restaurant[id].address}
        </p>
        <p class="restaurant-category">
          Kategória: {restaurant[id].category}
        </p>
        <button onClick={() => navigate(`/rendel/${restaurant[id].id}`)} >Rendelés</button>
        <button onClick={() => navigate(`/edit/${restaurant[id].id}`)} id="#editres">Szerkesztés</button>
      </div>
    </div>
  );
}
