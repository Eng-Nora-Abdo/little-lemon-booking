import Button from '../Button/Button'
import './Card.css'


export default function Card({ title, description }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>{description}</p>

      <Button text="Read More" />
    </div>
  )
}