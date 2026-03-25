import './card.css'
export default function Card({data}){
    return(
        <>
<div className="card">
    <p>User Id: {data.userId}</p>
    <h2>User :{data.title}</h2>
    <p>Desc:{data.body}</p>
</div>
</>
    )
}