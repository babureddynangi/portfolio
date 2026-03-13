import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Product Cloud Migration Owner</h4>
                <h5>Synchrony</h5>
              </div>
              <h3>NOW</h3>
            </div>
            <p>
              Leading organization-wide strategic cloud migration projects and
              managing cloud environment transitions.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>BTech Electronics and Communications Engineering</h4>
                <h5>Acharya Nagarjuna University</h5>
              </div>
              <h3>2007-2011</h3>
            </div>
            <p>
              Completed bachelor's degree focusing on electronics and communications.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
