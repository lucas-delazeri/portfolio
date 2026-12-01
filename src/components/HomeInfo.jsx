import { Link } from 'react-router-dom';
import { arrow } from '../assets/icons';

export const InfoBox = ({ text, link, btnText, onClick }) => (
  <div className="info-box">
    <p className='font-medium sm:text-xl text-center'>{text}</p>
    <Link to={link} onClick={onClick} className='neo-brutalism-white neo-btn'>
      {btnText}
      <img src={arrow} className='w-4 h-4 object-contain'/>
    </Link>
  </div>
)

const renderContent = {
  1: (
    <h1 className="sm:text-xl sm:leading-snug text-center neo-brutalism-blue py-4 px-8 text-white mx-5">
      Hi, I am <span className="font-semibold">Lucas</span>
      <br />
      A Software Developer
    </h1>
  ),
  4: (
    <InfoBox 
      text="Need a project done or looking for a deve? I'm just a few keystrokes away"  
      link="/contact"  
      btnText="Let's talk"
    />
  ),
}

const HomeInfo = ({ currentStage, onVisitAbout, onVisitPortfolio }) => {
  if (currentStage === 2) {
    return (
      <InfoBox
        text="Worked on a company and picked up many skills along the way"
        link="/about"
        btnText="Learn more"
        onClick={onVisitAbout}
      />
    )
  }

  if (currentStage === 3) {
    return (
      <InfoBox
        text="Led multiple projects to success over the years"
        link="/projects"
        btnText="Visit my portfolio"
        onClick={onVisitPortfolio}
      />
    )
  }

  return renderContent[currentStage] || null
}

export default HomeInfo