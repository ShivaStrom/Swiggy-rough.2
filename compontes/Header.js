

const Header = ()=>{
  return(
    <div className="header-container">
      <div className="header-logo">
        <div className="logo">
          <img src="https://media-assets.swiggy.com/swiggy/image/upload/fl_lossy,f_auto,q_auto/portal/static-assets/images/swiggy_logo_white.png"></img>
        </div>
      </div>
      <div className="header-info">
        <ul>
          <li>Swiggy coporate</li>
          <li>partner with us</li>
          <li><button className="get-app-btn">Get the app <img src="https://cdn-icons-png.flaticon.com/128/6941/6941884.png"></img> </button></li>
          <li><button className="sign-btn">Sign in</button></li>
        </ul>
      </div>
    </div>
  )
}

export default Header