import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import { useState } from 'react';
import BackendURL from '../BackendURL';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const UserLogin = () => {
    const navigate = useNavigate();
    const[mdata,setmdata] =  useState({})
    const handleChange = (e) =>{
        let name = e.target.name;
        let value = e.target.value;
        setmdata(values=>({...values,[name]:value}))
        console.log(mdata);
    }
    const handleSubmit = async(e) =>{
        e.preventDefault();
        let api = `${BackendURL}user/userLogin`;
        const res = await axios.post(api , mdata);
        console.log(res.data);
        localStorage.setItem('token', res.data.token);
        navigate('/home');
    }
    return(
        <>
          <h1 style={{textAlign:"center"}}>User Login</h1>
             <Form style={{width:'50%',margin:'auto',marginTop:'30px'}} >
      <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label> Email</Form.Label>
        <Form.Control type="text" placeholder="Enter email" name='email' onChange={handleChange}/>
        
      </Form.Group>
       <Form.Group className="mb-3" controlId="formBasicEmail">
        <Form.Label>password</Form.Label>
        <Form.Control type="text" placeholder="Enter Password" name='password' onChange={handleChange} />
        
      </Form.Group>
      
     
      <Button variant="primary" type="submit" onClick={handleSubmit}>
        Submit
      </Button>
      <button onClick={()=>{
        navigate('/register')
      }}>New user Want to register</button>
    </Form>
    
        
        </>
    )
}

export default UserLogin;