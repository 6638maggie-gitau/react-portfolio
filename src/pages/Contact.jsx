
import React from "react";
function Contact () {
    const styles={
        container:{
            display:"flex",
            flexDirection:"column",
            alignItems:"center",
            justifyContent:"center",
            minHeight:"100vh",
            textAlign:"center",
            padding:"20px",
        },
        title:{
            fontSize:"28px",
            color:"#333",
            marginBottom:"10px",
            marginTop:"10px",
        },
        info:{
            fontSize:"20px",
            color:"#555",
            lineHeight:"1.6",
        },
    }
    return (
        <div style={styles.container}>
           <h1 style={styles.title}>Contact Me</h1>
           <p style={styles.info}>Email: 6638maggie@gnail.com</p>
           <p style={styles.info}>Phone:+254 116119178</p>
           <p style={styles.info}>Feel free to reach out for collaborations</p>
        </div>
    );
}

export default Contact;