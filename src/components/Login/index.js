import {Component} from 'react'

import Cookies from 'js-cookie'

import {Redirect} from 'react-router-dom'

import './index.css'

class Login extends Component {
  state = {username: '', password: '', errorMsg: '', isShow: false}

  successUserLogin = jwtToken => {
    const {history} = this.props
    Cookies.set('jwt_token', jwtToken, {expires: 30})
    history.replace('/')
  }

  failure = errorMsg => {
    this.setState({isShow: true, errorMsg})
  }

  userLoginForm = async event => {
    const {username, password} = this.state
    event.preventDefault()

    const userDetails = {username, password}

    const url = 'https://apis.ccbp.in/login'

    const option = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, option)
    const data = await response.json()

    if (response.ok === true) {
      this.successUserLogin(data.jwt_token)
    } else {
      this.failure(data.error_msg)
    }
  }

  usersOnchange = event => {
    this.setState({username: event.target.value})
  }

  passwordOnchange = event => {
    this.setState({password: event.target.value})
  }

  render() {
    const {username, password, errorMsg, isShow} = this.state
    const jwtToken = Cookies.get('jwt_token')

    if (jwtToken !== undefined) {
      return <Redirect to="/" />
    }

    return (
      <div className="bg-login-container">
        <div className="bg-form-element-cotainer">
          <img
            className="logo-img-login"
            src="https://assets.ccbp.in/frontend/react-js/logo-img.png"
            alt="website logo"
          />
          <form onSubmit={this.userLoginForm}>
            <div className="user-login">
              <label htmlFor="Username" className="title-name">
                USERNAME
              </label>

              <div>
                <input
                  onChange={this.usersOnchange}
                  value={username}
                  placeholder="Username"
                  id="Username"
                  className="input-element"
                  type="text"
                />
              </div>
            </div>

            <div className="container-user-login">
              <label htmlFor="Password" className="title-name">
                PASSWORD
              </label>
              <div>
                <input
                  onChange={this.passwordOnchange}
                  value={password}
                  id="Password"
                  placeholder="Password"
                  className="input-element"
                  type="password"
                />
              </div>
            </div>
            <button type="submit" className="btn-user-login">
              Login
            </button>
          </form>
          {isShow && <p className="errormsg">{`*${errorMsg}`}</p>}
        </div>
      </div>
    )
  }
}

export default Login
