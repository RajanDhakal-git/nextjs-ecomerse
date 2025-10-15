
interface props{
    title:string
}
const Button = ({title}:props) => {
  return (
    <button className="btn btn-sm">{title}</button>
  )
}

export default Button