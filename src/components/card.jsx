import React from 'react'

const Card = (prop) => {
  return (
    <div className="parent">
      <div className="card">

        <div className="top">
          <div className="logo">
            <img src={prop.img} alt={prop.com} />
          </div>
          <span className="save">
            Save <i className="fa-regular fa-bookmark"></i>
          </span>
        </div>

        <h4 className="company">{prop.com}</h4>
        <h2 className="title">{prop.role}</h2>

        <div className="tags">
          <span>{prop.time}</span>
          <span>{prop.post}</span>
        </div>

        <div className="bottom">
          <p className="salary">
            {prop.price}<br />
            <small>{prop.dest}</small>
          </p>
          <button>Apply now</button>
        </div>

      </div>
    </div>
  )
}

export default Card
