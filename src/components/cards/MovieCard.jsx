import { Component } from "react";

export default class MovieCard extends Component{
    constructor(props){
        super(props)
    }
    render(){
        return <div id="moviecard" 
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
            <p>{this.props.desc}</p>
            <p><strong>gerne: </strong> {this.props.grnre}</p>
            <p>Rating <span
            style={{
            
              fontSize: "16px",
              marginBottom: "6px",
              color: "#16a34a", 
            }}
            >{this.props.rating}</span>  </p>
            <p><strong>Release</strong> {this.props.release}</p>
            <p>{this.props.duration}</p>
        </div>
    }
}