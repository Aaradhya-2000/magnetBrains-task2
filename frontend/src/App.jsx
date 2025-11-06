import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './layout';
import ProductUpload from './pages/Upload';
import Home from './pages/home';
import CartData from './pages/cartData';
import UserLogin from './pages/userLogin';
import UserRegister from './pages/userRegister';
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import SuccessPage from './pages/sucess';

// Load your Stripe public key (Replace with your actual public key)
const stripePromise = loadStripe('pk_test_51SQNMt7YsKARsqEkzXhDnlwoJjGXBH0gXfdQQ4iJYFxRfevIAVjbSm4q94ykRfshJ9gIbKCU4vddPmDNH9r8umGs00bUDiq3HJ');

const App = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Layout is a wrapper component to hold common elements */}
        <Route path='/' element={<Layout />}>
          <Route path='home' element={<Home />} />
          <Route path='upload' element={<ProductUpload />} />
          
          {/* Wrapping the CartData route inside the Elements component to enable Stripe */}
          <Route
            path='cart'
            element={
              <Elements stripe={stripePromise}>
                <CartData />
              </Elements>
            }
          />

          <Route path='login' element={<UserLogin />} />
          <Route path='register' element={<UserRegister />} />
          <Route path='success' element={<SuccessPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
