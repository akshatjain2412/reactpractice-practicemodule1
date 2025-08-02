import React from "react";
import '../cards.css';
export default function cards() {
  return (
    <div className="conatiner d-flex flex-row-3 flex-wrap m-5 ">

      <div className="card  d-flex flex-row justify-content-center flex-grow-1 flex-wrap">
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">Technology</h5>
          <p className="card-text ">
            Some quick example text to build on the card title and make up the
            bulk of the cards content.
          </p>
          <a href="/" className="btn btn-primary">
            Go somewhere
          </a>
        </div>

          <img
          src="https://picsum.photos/1080/1280"
          className="card-img-top img-fluid"
          alt="..."
        />
      </div>


      <div className="card d-flex flex-row flex-grow-1 justify-content-center" >
        <img
          src="https://picsum.photos/1080/1280"
          className="card-img-top"
          alt="..."
        />
        <div className="card-body ">
          <h5 className="card-title">Card title</h5>
          <p className="card-text">
            Some quick example text to build on the card title and make up the
            bulk of the cards content.
          </p>
          <a href="/" className="btn btn-primary">
            Go somewhere
          </a>
        </div>
      </div>



      <div className="card d-flex flex-row flex-grow-1 justify-content-center" >
        <img
          src="https://picsum.photos/1080/1280"
          className="card-img-top"
          alt="..."
        />
        <div className="card-body ">
          <h5 className="card-title">Card title</h5>
          <p className="card-text">
            Some quick example text to build on the card title and make up the
            bulk of the cards content.
          </p>
          <a href="/" className="btn btn-primary">
            Go somewhere
          </a>
        </div>
      </div>

    
    </div>
  );
}
