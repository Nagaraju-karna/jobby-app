import './index.css'

const BenifitsJob = props => {
  const {listOfBenifits} = props
  const {description, imageUrl} = listOfBenifits
  return (
    <div className="bg-container-benifits">
      <div className="container-of-head-benifits">
        <h1 className="head-benifits">Life at Company</h1>
        <p className="para-benifits">{description}</p>
      </div>
      <img alt="life at company" className="img-log-benifits" src={imageUrl} />
    </div>
  )
}

export default BenifitsJob
