import './index.css'

const NotFound = () => (
  <div className="not-found-container">
    <img
      className="not-found-logo"
      src="https://assets.ccbp.in/frontend/react-js/jobby-app-not-found-img.png"
      alt="not found"
    />
    <h1 className="heading-not-found">Page Not Found</h1>
    <p className="para-not-found">
      We are sorry, the page you requested could not be found
    </p>
  </div>
)

export default NotFound
