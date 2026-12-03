import { Navigate, Route, Routes } from 'react-router-dom'
import { ShopProvider } from './Mycomponents/ShopContext.jsx'
import Carts from './Pages/Carts.jsx'
import Contacts from './Pages/contacts.jsx'
import Checkout from './Pages/Checkout.jsx'
import AboutUs from './Pages/aboutus.jsx'
import Food from './Pages/Food.jsx'
import Favorite from './Pages/Favorite.jsx'
import Home from './Pages/Home.jsx'
import Login from './Pages/Login.jsx'
import Menu from './Pages/menu.jsx'
import Onboarding from './Pages/Onboarding.jsx'
import Reservation from './Pages/Reservation.jsx'
import Signup from './Pages/Signup.jsx'
import Drinks from './Pages/Drinks.jsx'

function App() {
  return (
    <ShopProvider>
      <Routes>
        <Route path="/" element={<Onboarding />} />
        <Route path="/home" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/food" element={<Food />} />
        <Route path="/drinks" element={<Drinks />} />
        <Route path="/carts" element={<Carts />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/contact" element={<Contacts />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/favorite" element={<Favorite />} />
        <Route path="/reservation" element={<Reservation />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </ShopProvider>
  )
}

export default App
