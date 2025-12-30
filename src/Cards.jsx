import { Component } from "react";
import HotelCards from "./components/cards/HotelCards";
import { hotelCards,foodCards,movieCards } from "./data";
import FoodCard from "./components/cards/FoodCard";
import MovieCard from "./components/cards/MovieCard";

export default class Cards extends Component{
    constructor(props){
        super(props)
    }
    render(){
        console.log(this.props.arr)
        return(
            <>
               {/* <div style={{padding:'10px',border:'1px solid gray',margin:'10px'}}>
                    <img src={this.props.ImgSrc} alt=" " style={{width:'200px'}}/>
                    <p>{this.props.Des}</p>
                    <p>{Number(this.props.bool)}</p>
                    <p>{String(this.props.undef)}</p>
                    <p>{String(this.props.null)}</p>
                    <p>{this.props.arr[1]}</p>
                    <p>name is {this.props.obj.name} age is {this.props.obj.age} he has skills {this.props.bool?'yes ⭐⭐⭐⭐⭐':'no'}</p>
                    <p>{this.props.null===null?'nothing':'something'}</p>
               </div> */}
               
               {/* <div style={{padding:'10px',border:'1px solid gray',margin:'10px'}}>
                    <img src={this.props.ImgSrc} alt=" " style={{width:'200px'}}/>
                    <p>{this.props.Des}</p>
               </div>
               <div>
                
               </div> */}


               <div style={{display:'flex',flexWrap:'wrap'}}>
                {
                hotelCards.map(hotelCard=>{
                    return <HotelCards
                    img={hotelCard.imgSrc}
                    title={hotelCard.title}
                    imgAlt={hotelCard.title}
                    desc={hotelCard.description}
                    loc={hotelCard.location}
                    price={hotelCard.pricePerNight}
                    rate={hotelCard.rating}
                    amenities={hotelCard.amenities}
                    />
                })
               }
               </div>
               <div style={{display:'flex'}}>
                {
                    foodCards.map(foodcard=><FoodCard
                    img={foodcard.imgSrc}
                    title={foodcard.title}
                    desc={foodcard.description}
                    cat={foodcard.category}
                    price={foodcard.price}
                    rating={foodcard.rating}
                    veg={foodcard.isVeg}
                    />)
                }
               </div>
               <div style={{display:'flex'}}> 
                    {
                        movieCards.map(movie=><MovieCard
                         img={movie.imgSrc}
                         title={movie.title}
                         desc={movie.description}
                         grnre={movie.genre.join(' #')}
                         release={movie.releaseYear}
                         rating={movie.rating}
                         duration={movie.isVeg}
                        />)
                    }
               </div>
            </>
        )
    }
}