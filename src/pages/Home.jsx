
import React from "react";
function Home (){
    const stlyes={
        container :{
            display: "flex",
            fontFamily:"Arial,sans-serif",
            backgroundColor:"#f5f5f5",
            minHeight:"100vh",
            gap:"05px"
        },
        leftColumn:{
            flex:"1",
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            padding:"20px",
        },
        rightColumn:{
            flex:"1",
            display:"flex",
            alignItems:"center",
            justifyContent:"center",
            padding:"10px",
            textAlign:"left",
        },
        image:{
            width:"250px",
            height:"250px",
            borderRadius:"50%",
            objectFit:"cover",
            marginBottom:"20px",
            boxShadow:"0 4px  8px rgb(0,0,0,0.2)",
        },
        p:{
            maxWidth:"400px",
            fontSize:"15px",
            lineHeight:"1.6",
            Color:"#333",
            textAlign:"right",
        },
    }
    return (
        <div style={stlyes.container}>
            <div style={stlyes.leftColumn}>
            <img src="Developer programmer-Программист-разработчик (2).jpeg" alt="" style={stlyes.image}/>
            </div>
            <div style={stlyes.rightColumn}> 
            <p style={stlyes.p}>Am a student at Meru University of Science and Technology pursuing Computer Science and 
                aspiring to be a software engineer.The dream to be a tech guru is what inspires me to 
                this journey in coding where I turn ideas of problems into real world problem.
            </p>
            </div>
        </div>
    );
}

export default Home;