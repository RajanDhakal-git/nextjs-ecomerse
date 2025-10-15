"use client"
import Card from "@/components/Card"

import { useMycontext } from "@/context/ContextProviders"


const page = () => {
  const { apiData , handeOnCart } = useMycontext()

  return (
    <>
      <div className="container p-5 ">
      
        <div className="card grid grid-cols-3 gap-2 mt-4">
          {apiData?.map((item) => {
            return <div key={item.id}>
              <Card
                image={item.image}
                id={item.id}
                price={item.price}
                title={item.title}
                func = {()=> handeOnCart(item)}
              />
            </div>
          })}
        </div>
      </div>
    </>
  )
}

export default page