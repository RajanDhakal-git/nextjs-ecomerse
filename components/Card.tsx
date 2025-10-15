

interface Props {
  id: number
  image: string
  price: string
  title: string,
  func:()=>void
}

const Card = ({ id, image, price, title,func }: Props) => {
  return (
    <div className="card bg-base-100  shadow-md">
      <figure className="h-60 flex justify-center items-center overflow-hidden ">
        <img
          src={image}
          alt={title}
          className="h-full object-contain"
        />
      </figure>
      <div className="card-body items-center text-center">
        <h2 className="card-title text-base font-semibold">{title}</h2>
        <p className="text-sm font-medium">${price}</p>
        <div className="card-actions mt-2">
          <button onClick={func} className="btn btn-primary btn-sm">Buy Now</button>
        </div>
      </div>
    </div>
  )
}

export default Card
