import React, { Component } from 'react'

export class NewsItem extends Component {
  
  render() {
    let {title, discription, imgUrl, newsUrl, author, date, source} = this.props;

    return (
      <div className='my-3'>
        <div className="card">
          <span className="position-absolute top-0 translate-middle badge rounded-pill bg-danger" style={{left:'90%',zIndex: '1'}}>
            {source}
          </span>
          <img src={imgUrl} className="card-img-top" alt="..." />
            <div className="card-body">
              <h5 className="card-title">{title}...</h5>
              <p className="card-text">{discription}...</p>
              <p className="card-text"><small className="text-body-secondary">By {author} on {new Date(date).toGMTString()}</small></p>
              <a href={newsUrl} target='__blank' className="btn btn-dark btn-sm">Read More...</a>
            </div>
        </div>
      </div>
    )

  }
}

export default NewsItem
