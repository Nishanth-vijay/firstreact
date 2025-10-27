import Bodydesc from './Bodydesc.jsx';
import Bodynav from './Bodynav.jsx';
import './body.css';
function Body1() {


    return (
        <div id = "body1">
           <div id="img">    <div id="bod"><img src="./hell.jpeg" alt="" />
            <a href="">Freeze Delight</a>
            </div>  <img src="https://sample-website-pi.vercel.app/images/bg-home.jpg" alt="FreezeDelight" />
             </div>
            <Bodydesc />
            <Bodynav />
        </div>



    )

}

export default Body1;