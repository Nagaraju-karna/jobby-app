import './index.css'

const Skills = props => {
  const {detailsOfSkills} = props
  const {imageUrl, name} = detailsOfSkills
  return (
    <li>
      <div className="container-of-logo-ofSkill-and-para">
        <img className="logo-and-img-of-skills" src={imageUrl} alt={name} />
        <p className="para-of-skills">{name}</p>
      </div>
    </li>
  )
}

export default Skills
