import React,{useState} from 'react'
import { NavLink, useNavigate } from 'react-router-dom';


function Login() {
  const navigate = useNavigate();
  const [error, setErrors] = useState("");
  const [formdata, setFormData] = useState({
    email:"",
    password:""
  });


  function handleChange(event) {
    const {name, value} = event.target;
    setFormData((prev) =>({
      ...prev,
      [name]:value
   }))

  }

  function handleSubmit(event){
   event.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];
    const email = formdata.email;
    const password = formdata.password;

    const validUser = users.find((user) =>{
      return  user.email === email && user.password === password;
    })


    if(validUser){
      alert("Login Successfull!");
      console.log("user Logged",validUser.fname);
      
      navigate("/");
    }
    else{
      setErrors('Invalid Email or Password');
    }

  }


  return (

    <div className="login-page">
      <div className="login-card">
         <h1 className='login-title'>Login</h1>

      {error && <p  style={{ color: 'red' }}>{error}</p>}
       <form className='login-form' onSubmit={handleSubmit}>
        <label className="form-group"><span>Email</span>

          <input
        name='email'
        placeholder='Enter your Email'
        value={formdata.email}
        onChange={handleChange}
        />

        </label>

        <label  className='form-group'>
          <span>Password</span>
        <input
        name="password"
        placeholder='Enter your Password'
        value={formdata.password}
        onChange={handleChange}
        />
        </label>

        <button type='submit' className="submit-btn">Login</button>

      </form>
      <p className='register-text'>Create Your Account? <NavLink to='/register' className='register-link'>Register</NavLink></p>
      </div>
    </div>
  )
}

export default Login
