
function Product(prop){
    let {image,name,brand,description,price}=prop.products;
    return(
       <div >
      <img src={image} alt="" className="w-fit h-48 "/>
      <div className="pt-3 space-y-2">
        <h2 className="text-lg font-bold">
          {name}
        </h2>
        <p className=" text-gray-500">
          {brand}
        </p>
        <p className=" text-gray-600 line-clamp-3">
          {description}
        </p>
        <div className="font-bold text-blue-600 pt-2 pb-2"> <p>${price}</p> </div>
      </div>
    </div>
    )
}
export default Product;