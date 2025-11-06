import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState ,useEffect} from 'react';
import BackendURL from '../BackendURL';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
const ProductUpload = () => {
    const navigate = useNavigate()
    const[mdata,setmdata] =  useState({})
    const token = localStorage.getItem('token');
   const Auth = ()=>{
      if(!token){
        navigate('/login');
        alert("Please login first");
      }
      
    }
    useEffect(()=>{
      Auth();
    },[])
    const handleChange = (e) =>{
        let name = e.target.name;
        let value = e.target.value;
        setmdata(values=>({...values,[name]:value}))
        console.log(mdata);
    }
    const handleSubmit = async(e) =>{
        e.preventDefault();
        let api = `${BackendURL}user/uploadproduct`;
        const res = await axios.post(api , mdata);
        console.log(res.data);
    }
    return(
        <>
          <h1 style={{textAlign:"center"}}>Upload Product</h1>
             <Form style={{width:'50%',margin:'auto',marginTop:'30px'}} >
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Product Name</Form.Label>
        <Form.Control type="text" placeholder="Enter Product Name" name='name' onChange={handleChange}/>
        
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Product Description</Form.Label>
        <Form.Control type="text" placeholder="Enter Product Description" name='description' onChange={handleChange} />
        
      </Form.Group>
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>Product Price</Form.Label>
        <Form.Control type="text" placeholder="Enter Product Price" name='price' onChange={handleChange} />
        
      </Form.Group>
     
      <Button variant="primary" type="submit" onClick={handleSubmit}>
        Submit
      </Button>
    </Form>
    
        
        </>
    )
}

export default ProductUpload;