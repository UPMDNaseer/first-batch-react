// import logo from './logo.svg';
// import './App.css';
// import { Member } from './Member';
// import AboutUs from './AboutUs';

// function App() {
//   const appStyle = {backgroundColor:"blue", textAlign:'center'}

//   const people = [
//     { name: "Naga Lakshmi", city: "Chennai" },
//     { name: "Kota Srikanth Reddy", city: "Chennai" },
//     { name: "Manikanta Kolusu", city: "Texas" },
//     { name: "Someswararao M", city: "Anakapalle" },
//     { name: "Jaya Surya Mallela", city: "Anantapur" },
//     { name: "Sripathi Mamillapalli", city: "Tadikonda, Guntur" },
//     { name: "Gajula Venkateswaramma", city: "Bengaluru" },
//     { name: "Srinivasa Batta", city: "Toronto" },
//     { name: "Vamsi Kuncham", city: "Visakhapatnam" },
//     { name: "Praveen Achari", city: "Kurnool" },
//     { name: "Mallikarjun Thagili", city: "Telangana" },
//     { name: "Maruthi Rao", city: "Hyderabad" },
//     { name: "Siva Kumar", city: "Bengaluru" },
//     { name: "Satyasai Kandivalasa", city: "Kakinada" },
//     { name: "Rameshbabu K", city: "Palakollu" },
//     { name: "Arjun Reddy", city: "Hyderabad" },
//     { name: "Priya Sharma", city: "Mumbai" },
//     { name: "Rajesh Kumar", city: "Delhi" },
//     { name: "Sneha Patel", city: "Ahmedabad" },
//     { name: "Vikram Singh", city: "Pune" },
//     { name: "Ananya Iyer", city: "Chennai" },
//     { name: "Rahul Mehta", city: "Kolkata" },
//     { name: "Deepika Joshi", city: "Bengaluru" },
//     { name: "Karthik Nair", city: "Kochi" },
//     { name: "Meera Krishnan", city: "Coimbatore" },
//     { name: "Sanjay Verma", city: "Lucknow" },
//     { name: "Pooja Gupta", city: "Jaipur" },
//     { name: "Amit Shah", city: "Surat" },
//     { name: "Neha Reddy", city: "Vijayawada" }
// ];
//   return (
//     <div>
//       {/* <h1 style= "background-color: blue">First batch is best batch</h1> */}
//       <h1 style={appStyle}>First batch is best batch</h1>

//       <AboutUs/>
//       <div className='members-container'>
//         {people.map(function(member){
//           return <Member name={member.name} city={member.city} />
//         })}

//       <Member name="Charan" city="Hyderabad" />
//       <Member name="Maruthi" city="Guntur" />
//       <Member name="Valli" city="Bangalore" />
//       </div>
//     </div>
//   );
// }

// export default App;


import './App.css';
import { Member } from './components/member/Member';
import AboutUs from './components/aboutus/AboutUs';

function App() {
  const appStyle = {
    backgroundColor: "orange", 
    textAlign: 'center',
    padding: '20px',
    margin: 0,
    color: 'white'
  }

  const people = [
    { name: "Naga Lakshmi", city: "Chennai" },
    { name: "Kota Srikanth Reddy", city: "Chennai" },
    { name: "Manikanta Kolusu", city: "Texas" },
    { name: "Someswararao M", city: "Anakapalle" },
    { name: "Jaya Surya Mallela", city: "Anantapur" },
    { name: "Sripathi Mamillapalli", city: "Tadikonda, Guntur" },
    { name: "Gajula Venkateswaramma", city: "Bengaluru" },
    { name: "Srinivasa Batta", city: "Toronto" },
    { name: "Vamsi Kuncham", city: "Visakhapatnam" },
    { name: "Praveen Achari", city: "Kurnool" },
    { name: "Mallikarjun Thagili", city: "Telangana" },
    { name: "Maruthi Rao", city: "Hyderabad" },
    { name: "Siva Kumar", city: "Bengaluru" },
    { name: "Satyasai Kandivalasa", city: "Kakinada" },
    { name: "Rameshbabu K", city: "Palakollu" },
    { name: "Arjun Reddy", city: "Hyderabad" },
    { name: "Priya Sharma", city: "Mumbai" },
    { name: "Rajesh Kumar", city: "Delhi" },
    { name: "Sneha Patel", city: "Ahmedabad" },
    { name: "Vikram Singh", city: "Pune" },
    { name: "Ananya Iyer", city: "Chennai" },
    { name: "Rahul Mehta", city: "Kolkata" },
    { name: "Deepika Joshi", city: "Bengaluru" },
    { name: "Karthik Nair", city: "Kochi" },
    { name: "Meera Krishnan", city: "Coimbatore" },
    { name: "Sanjay Verma", city: "Lucknow" },
    { name: "Pooja Gupta", city: "Jaipur" },
    { name: "Amit Shah", city: "Surat" },
    { name: "Neha Reddy", city: "Vijayawada" }
  ];

  return (
    <div>
      <h1 style={appStyle}>Naseer React Project</h1>
      <AboutUs/>
      <div className='members-container'>
        {people.map(function(member, index){
          return <Member key={index} name={member.name} city={member.city} />
        })}
      </div>
    </div>
  );
}

export default App;