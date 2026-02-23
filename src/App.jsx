import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Login from './pages/Login'
import HeadOffice from './pages/HeadOffice'
import Supplier from './pages/Supplier'
import Products from './pages/Products'
import Orders from './pages/Orders'
import Account from './pages/Account'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={<Navigate to="/head-office" replace />} />
        <Route element={<Layout />}>
          <Route path="/head-office" element={<HeadOffice />} />
          <Route path="/suppliers" element={<Supplier />} />
          <Route path="/products" element={<Products />} />
          <Route path="/orders" element={<Orders />} />
          <Route path="/account" element={<Account />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
