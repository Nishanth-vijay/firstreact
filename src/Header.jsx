import './header.css'

function Header() {




    return (
        <div id="header" style={{ display: "flex", backgroundColor: "beige",height:"10vh" }}       >

            <img src="https://sample-website-pi.vercel.app/images/logo.png" alt="Freeze" />

            <div id="hello">

                {/* <div>HOME </div>
                <div>ABOUT</div>
                <div>BLOG </div>
                <div>CONTENT</div> */}
<a href="">Home</a>
<a href="">About</a>
<a href="">Blog</a>
<a href="">Content</a>
{/* <a href=""></a> */}

            </div>

        </div>
    )
}

export default Header;