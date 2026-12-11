import {BrowserRouter, Switch, Route, Redirect} from 'react-router-dom'

import Home from './components/Home'
import Jobs from './components/Jobs'
import Login from './components/Login'
import NotFound from './components/NotFound'
import JodDetails from './components/JobDetailsDescription'
import AllProtectionLink from './components/AllProtectionUser'

import './App.css'

const employmentTypesList = [
  {label: 'Full Time', employmentTypeId: 'FULLTIME'},
  {label: 'Part Time', employmentTypeId: 'PARTTIME'},
  {label: 'Freelance', employmentTypeId: 'FREELANCE'},
  {label: 'Internship', employmentTypeId: 'INTERNSHIP'},
]

const salaryRangesList = [
  {salaryRangeId: '1000000', label: '10 LPA and above'},
  {salaryRangeId: '2000000', label: '20 LPA and above'},
  {salaryRangeId: '3000000', label: '30 LPA and above'},
  {salaryRangeId: '4000000', label: '40 LPA and above'},
]

const JobsRoute = props => (
  <Jobs
    {...props}
    typeList={employmentTypesList}
    salaryList={salaryRangesList}
  />
)

const App = () => (
  <BrowserRouter>
    <Switch>
      <Route exact path="/login" component={Login} />

      <AllProtectionLink exact path="/" component={Home} />

      <AllProtectionLink exact path="/jobs" component={JobsRoute} />

      <AllProtectionLink exact path="/jobs/:id" component={JodDetails} />

      <Route exact path="/not-found" component={NotFound} />

      <Redirect to="/not-found" />
    </Switch>
  </BrowserRouter>
)

export default App
