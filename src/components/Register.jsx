import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';



function Register() {

   const [formdata, setFormData] = useState({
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

   if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formdata.email))
    newErrors.email = "Enter a valid email";

   if(formdata.passowrd < 8)
    newErrors.passowrd = "Password must contain at least 8 characters";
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
      }

      existingUsers.push(formdata);
      localStorage.setItem('users', JSON.stringify(existingUsers));

      alert("Registerd Successfully");
      navigate('/login');
    }
  }

  return(
    <div>
      <form onSubmit={handleSubmit}>
        <label>Email

          <input
        name='email'
        placeholder='Enter your Email'
        value={formdata.email}
        onChange={handleChange}
        required
        />
        {error.email && <p>{error.email}</p>}

        </label>

        <label>Password
        <input
        name="password"
        placeholder='Enter your Password'
        value={formdata.password}
        onChange={handleChange}
        required
        />
        {error.password} && <p>{error.password}</p>
        </label>
      <button type='submit'>Register</button>
      </form>

    </div>
  )
}

export default Register;