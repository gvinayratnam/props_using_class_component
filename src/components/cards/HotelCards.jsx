import { Component } from "react";

export default class HotelCards extends Component {
  render() {
    return (
      <>
        <div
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
          <h1
            style={{
              fontSize: "18px",
              marginBottom: "8px",
              color: "#1f2937", 
            }}
          >
            {this.props.title}
          </h1>

          <img
            src={this.props.img}
            alt={this.props.title}
            style={{
              width: "100%",
              height: "150px",
              objectFit: "cover",
              borderRadius: "8px",
              marginBottom: "10px",
            }}
          />

          <p
            style={{
              fontSize: "14px",
              margin: "6px 0",
              color: "#4b5563", 
            }}
          >
            {this.props.desc}
          </p>

          <span
            style={{
              display: "block",
              fontSize: "13px",
              color: "#2563eb", 
              marginBottom: "6px",
              fontWeight: "500",
            }}
          >
            📍 {this.props.loc}
          </span>

          <strong
            style={{
              display: "block",
              fontSize: "16px",
              marginBottom: "6px",
              color: "#16a34a", 
            }}
          >
            ₹ {this.props.price}
          </strong>

          <p
            style={{
              fontSize: "14px",
              margin: "6px 0",
              color: "#f59e0b", 
              fontWeight: "600",
            }}
          >
            ⭐ Rating: {this.props.rate}
          </p>

          <strong
            style={{
              fontSize: "14px",
              color: "#111827",
            }}
          >
            Amenities
          </strong>

          <ol
            style={{
              paddingLeft: "18px",
              fontSize: "13px",
              marginTop: "6px",
              color: "#374151",
            }}
          >
            {this.props.amenities.map((amen) => (
              <li  style={{ marginBottom: "4px" }}>
                {amen}
              </li>
            ))}

          </ol>
        </div>
        
      </>
    );
  }
}
