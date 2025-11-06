import Carousel from 'react-bootstrap/Carousel';
import a1 from "../images/a1.jpg"
import a2 from "../images/a2.jpg"
import a3 from "../images/a3.jpg"
import { useState ,useEffect } from 'react';
import BackendURL from '../BackendURL';
import axios from 'axios';
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { addToCart } from './cartSlice';
import { useNavigate } from 'react-router-dom';

import { useDispatch } from 'react-redux';
const Home = () => {
    const navigate = useNavigate();
      const token = localStorage.getItem('token');
    const dispatch = useDispatch();
    const[mdata,setmdata] =  useState([])
    const loadData =  async()=>{
        let api = `${BackendURL}user/getproducts`;
        const res = await axios.get(api);
        console.log(res.data);
        setmdata(res.data.product);
    }
    const Auth = ()=>{
      if(!token){
        navigate('/login');
        alert("Please login first");
      }
      
    }
useEffect(()=>{
    loadData();
    Auth();
},[])

let ans = mdata.map((key)=>{
  return(
    <>
       <Card >
     
      <Card.Body>
        <Card.Title> {key.name}</Card.Title>
        <Card.Text>
         {key.description}  <h1>   {key.price} </h1>
        </Card.Text>
  <Button variant="primary" onClick={()=>{
    dispatch( addToCart({
         id: key._id,
         name: key.name,
         description: key.description,
         price: key.price,
         qnty : 1
    }))

  }}>Add to Cart</Button>
      </Card.Body>
    </Card>
    </>
  )
})
    return(
        <>
           <Carousel>
      <Carousel.Item>
        <img src={a1} alt="" style={{width:"100%",height:"400px"}} />
        <Carousel.Caption>
          
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
         <img src={a2} alt=""  style={{width:"100%",height:"400px"}} />
        <Carousel.Caption>
          
        </Carousel.Caption>
      </Carousel.Item>
      <Carousel.Item>
            <img src={a3} alt=""  style={{width:"100%",height:"400px"}} />
        <Carousel.Caption>
         
        </Carousel.Caption>
      </Carousel.Item>
    </Carousel>
    <h1>Product List </h1>
    <div className='products'>
        
        {ans}
    </div>
        
        </>
    )
}

export default Home;