import './App.css'
import RestaurantList from './Components/RestaurantList'

const GetRestaurants = async () => {
  const response = await fetch("http://localhost:3000/api/restaurants");
  const data = await response.json();
  return data;
}

function App() {

  return (
    <>
      <RestaurantList restaurants={GetRestaurants()} />
    </>
  )
}

export default App
