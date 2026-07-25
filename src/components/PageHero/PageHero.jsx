import { Link } from "react-router-dom";
import "./PageHero.css";

function PageHero({ title, subtitle, backgroundImage, breadcrumb }) {
  return (
    <section
      className="page-hero"
      style={{
        backgroundImage: `url(${backgroundImage})`,
      }}
    >  
      <div className="page-hero-overlay">
        <div className="section-container page-hero-content">
          <p className="breadcrumb">
            <Link to="/">Home</Link> <span>/</span> {breadcrumb}
          </p>
          <h1>{title}</h1>

          <p>{subtitle}</p>

        </div>
      </div>
    </section>
  );
}

export default PageHero;