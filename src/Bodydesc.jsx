import React from "react";

class Bodydesc extends React.Component {
    divc = {
        paddingLeft: "20%"
    }

    h11 = {
        colour: "red"
    }


    h31 = {
        colour: "purple"


    }
    p1 = {
        colour: "purple"


    }
    render() {
        return (
            <div id="bodydesc"  >
                <div style={this.divc}>
                    <h3 style={this.h31}>NEW PRODUCT</h3>
                    <h1 style={this.h11}>The Twist of Healthy Yogurt</h1>
                    <p style={this.p1}>This website template has been designed by Nishnath </p>
                </div>
                <div>
                    <img src="https://sample-website-pi.vercel.app/images/yogurt.jpg" alt="Strawberry" />
                </div>

            </div>
        )
    }

}

export default Bodydesc;