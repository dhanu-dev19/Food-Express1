import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../Buttons/Button';

function RestCard({filteredFood=[]}) {


    function handleAddToOrder(item){
      localStorage.setItem('activeOrder',JSON.stringify(item));
      navigate('/track-order',{state:{orderItem:item}});
    }

    const navigate = useNavigate(null);
  return (
    <div>
      <div className="food-grid">
              {filteredFood.map((item) =>  {
              const  { id, title, desc, price, image } = item;

                 return(

                  <div key={id} className="food-card">
                  <div className="food-left">
                    <h3>{title}</h3>
                    <p>{desc}</p>
                    <span>{price}</span>
                  </div>

                  <div className="food-right">
                    <img src={image} alt={title} />

                    <Button
                     onClick={()=>handleAddToOrder(item)}
                     classname={'add-btn'}
                     btnname={"+"}
                    />
                  </div>
                </div>

                 );
              })}
            </div>
    </div>
  );
}

export default RestCard;
