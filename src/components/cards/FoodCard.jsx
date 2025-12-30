import { Component } from "react";

export default class FoodCard extends Component{
    constructor(props){
        super(props)
    }
    render(){
        return <div id="foodcard"
        style={{
            width: "260px",
            border: "1px solid #e0e0e0",
            borderRadius: "10px",
            padding: "14px",
            margin: "12px",
            fontFamily: "Arial, sans-serif",
            backgroundColor: "#f9fafb", 
            boxShadow: '#00000030 1px 1px 11px 3px'
          }}
         >
            <img src={this.props.img} alt="" 
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
              marginBottom: "10px",
            }}
            />
            <h2
             style={{
              fontSize: "18px",
              marginBottom: "8px",
              color: "#1f2937",
            }}
            >{this.props.title}</h2>
            <p
             style={{
              fontSize: "14px",
              margin: "6px 0",
              color: "#4b5563", 
            }}
            >{this.props.desc}</p>
            <p
            style={{
              display: "block",
              fontSize: "13px",
              color: "#2563eb", 
              marginBottom: "6px",
              fontWeight: "500",
            }}
            ><strong>category: </strong> {this.props.cat}</p>
            <p>Rating <span 
            style={{
              display: "block",
              fontSize: "16px",
              marginBottom: "6px",
              color: "#16a34a", 
            }}
            >{this.props.rating}</span> <strong>price</strong> ₹{this.props.price}</p>
            <p>{this.props.veg?'Veg':'Non-veg'}</p>
        </div>
    }
}