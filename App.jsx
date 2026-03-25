import { useState ,  useEffect} from 'react'
import Card from './card'
import './card.css'
function App() {
  const [data, setdata] = useState([])
  useEffect(() => {
     async function Api() {
    try{
      const response = await fetch("https://jsonplaceholder.typicode.com/posts")

      const data = await response.json()
      setdata(data);
    }
    catch(error){
      console.log("E: ", error);
      
    }
  }
   Api()
  }, [])

  return (
  <div className="card-container">
   {data.map((item) =>(
    <Card data={item}/>
   ))}
 </div>)
}

export default App
