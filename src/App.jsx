import React from 'react'
import Card from './components/card.jsx';
import amazon from './assets/l1.jpg';
import l2 from './assets/l2.jpg';
import l3 from './assets/l4.jpg';
import l4 from './assets/l5.jpg';
import l5 from './assets/videoframe_2039.png';



const App = () => {
 const cardsData = [
  {
    logo: amazon,
    company: "Amazon",
    role: "UI/UX Designer",
    time: "Part-Time",
    post: "Senior Level",
    price: "$120/hr",
    destination: "Mumbai, India"
  },
  {
    logo: l2,
    company: "Google",
    role: "Frontend Developer",
    time: "Full-Time",
    post: "Junior Level",
    price: "$80/hr",
    destination: "Bangalore, India"
  },
  {
    logo: l3,
    company: "Microsoft",
    role: "Backend Developer",
    time: "Full-Time",
    post: "Senior Level",
    price: "$150/hr",
    destination: "Hyderabad, India"
  },
  {
    logo: l4,
    company: "Meta",
    role: "React Developer",
    time: "Part-Time",
    post: "Mid Level",
    price: "$100/hr",
    destination: "Pune, India"
  },
  {
    logo: l5,
    company: "Netflix",
    role: "Product Designer",
    time: "Contract",
    post: "Senior Level",
    price: "$140/hr",
    destination: "Remote"
  }
];

  return (
    <div className='cards'>
      {
        cardsData.map(function (elem) {
          return(
            <div>
              <Card img={elem.logo} com={elem.company} role={elem.role}
          time={elem.time} post={elem.post} price={elem.price}
          dest={elem.destination} />
          </div>
          

        )})
      }
      


    </div>
  )
}
export default App;