import {Link} from 'react-router-dom'

import {BsStarFill, BsBriefcase} from 'react-icons/bs'

import {MdLocationOn} from 'react-icons/md'

import './index.css'

const UsersJobsSearch = props => {
  const {jobsSearchList} = props
  const {
    companyLogoUrl,
    employmentType,
    jobDescription,
    location,
    packagePerAnnum,
    rating,
    title,
    id,
  } = jobsSearchList
  return (
    <Link to={`/jobs/${id}`}>
      <div className="user-serach-jobs-container">
        <div className="container-jobs-user-serach">
          <img
            className="company-logo"
            src={companyLogoUrl}
            alt="company logo"
          />
          <div className="title-rating-container">
            <h1 className="title-company">{title}</h1>
            <div className="rating-container">
              <BsStarFill className="start-logo" />
              <p className="rating-para">{rating}</p>
            </div>
          </div>
        </div>

        <div className="location-income-container">
          <div className="location-office-type-container">
            <div className="location-container">
              <MdLocationOn className="react-icon-para" />
              <p className="paragraph">{location}</p>
            </div>
            <div className="office-container">
              <BsBriefcase className="react-icon-para" />
              <p className="paragraph">{employmentType}</p>
            </div>
          </div>
          <div>
            <p className="package-para">{packagePerAnnum}</p>
          </div>
        </div>
        <hr />
        <p className="para-description">Description</p>
        <h1 className="job-description">{jobDescription}</h1>
      </div>
    </Link>
  )
}

export default UsersJobsSearch
