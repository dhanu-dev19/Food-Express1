import React, { useState } from 'react';
import { useNavigate,NavLink } from 'react-router-dom';
import Button from '../components/atoms/Buttons/Button';
import Footer from '../components/molecules/Footer';
import Input from '../components/atoms/Input/Input';



function Register() {

   const [formdata, setFormData] = useState({
    fname:"",
    email:"",
    password:""
  });
  const [error,setError] = useState({})
  const navigate = useNavigate();


  function handleChange(event){
    const {name, value} = event.target;
    setFormData((prev) =>({
      ...prev,
      [name]:value

    }));
  }


  function validation(){
   const newErrors= {};

   if(!formdata.fname.trim())
    newErrors.fname = "Name is required";

   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formdata.email))
    newErrors.email = "Enter a valid email";

   if(formdata.password.length < 8)
    newErrors.password = "Password must contain at least 8 characters";
    console.log(Object.keys(newErrors))
     return newErrors;
  }



  function handleSubmit(event){
    event.preventDefault();

    const valiadationErros = validation();
    setError(valiadationErros);

    if(Object.keys(valiadationErros).length === 0){

      const existingUsers = JSON.parse(localStorage.getItem('users')) || [];

      const userExists = existingUsers.some((user) => user.email === formdata.email);
      if(userExists){
        alert("Email is already registered!")
        setFormData({
            fname:"",
            email:"",
            password:""
        })
        return
      }

      existingUsers.push(formdata);
      localStorage.setItem('users', JSON.stringify(existingUsers));

      alert("Registerd Successfully");
      navigate('/login');
    }
  }

  return(

    <>
    <div  className="login-page">
      <div  className="login-card">
        <h1 className='login-title'>Register</h1>
      <form className='login-form' onSubmit={handleSubmit}>
        <label className="form-group"> <span>Full Name</span>

        <Input
        name={'fname'}
        placeholder={'Enter your Name'}
        value={formdata.fname}
        onChange={handleChange}
        />

        {error.fname && <p className='error-message'>{error.fname}</p>}

        </label>
        <label className="form-group"> <span>Email</span>

        <Input
          name={'email'}
          placeholder={'Enter your Email'}
          value={formdata.email}
          onChange={handleChange}
          required={'required'}
        />
        {error.email && <p className='error-message'>{error.email}</p>}
        </label>

        <label  className="form-group"> <span>Password</span>

        <Input
         name={'password'}
         placeholder={'Enter your Password'}
         value={formdata.password}
         onChange={handleChange}
         required={'required'}
        />
        {error.password && <p className='error-message'>{error.password}</p>}
        </label>
       <Button btnname={"Register"} classname={"submit-btn"}/>
      </form>
        <p className='register-text'>If You Already Have Account? <NavLink to='/login' className='register-link'>Login</NavLink></p>
    </div>
    </div>
     <Footer/>
    </>
  )
}

export default Register;